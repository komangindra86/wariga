import React from 'react';
import { Linking } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ReactTestRenderer, { act } from 'react-test-renderer';

let mockData: unknown;

jest.mock('@tanstack/react-query', () => ({
    ...jest.requireActual('@tanstack/react-query'),
    useMutation: jest.fn(() => ({ isPending: false, mutate: jest.fn() })),
    useQuery: jest.fn(() => ({
        data: mockData,
        isError: false,
        isPending: false,
        refetch: jest.fn(),
    })),
    useQueryClient: jest.fn(() => ({ invalidateQueries: jest.fn() })),
}));

import { AppButton } from '@/components';
import { DewasaDetailScreen } from '@/screens/DewasaDetailScreen';
import type { DewasaDetail } from '@/types/domain';
import { invitationLink } from '@/utils/invitationLink';

function detail(
    slug: string,
    status: DewasaDetail['status'] = 'recommended',
    date = '2099-06-15',
): DewasaDetail {
    return {
        activity: { id: 1, name: slug, slug },
        classification: 'Baik',
        date,
        main_reasons: [],
        score: 80,
        status,
    };
}

async function invitationButton(data: DewasaDetail) {
    mockData = data;
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await act(() => {
        renderer = ReactTestRenderer.create(
            <SafeAreaProvider
                initialMetrics={{
                    frame: { height: 800, width: 400, x: 0, y: 0 },
                    insets: { bottom: 0, left: 0, right: 0, top: 0 },
                }}
            >
                <DewasaDetailScreen
                    navigation={{ navigate: jest.fn() } as any}
                    route={
                        {
                            params: {
                                activity: data.activity.slug,
                                date: data.date,
                            },
                        } as any
                    }
                />
            </SafeAreaProvider>,
        );
    });
    return renderer!.root
        .findAllByType(AppButton)
        .find(button => button.props.label.startsWith('Buat undangan'));
}

describe('tombol undangan pada detail dewasa', () => {
    test('mengarah ke undangan upacara yang sama', () => {
        const url = (slug: string) => invitationLink(detail(slug))?.url;

        expect(url('pawiwahan')).toBe(
            'https://undangan.balisantih.com/undangan/pernikahan?dari=wariga',
        );
        expect(url('mepandes')).toBe(
            'https://undangan.balisantih.com/undangan/mepandes?dari=wariga',
        );
        expect(url('manusa-yadnya')).toBe(
            'https://undangan.balisantih.com/template?dari=wariga',
        );
    });

    test('tidak tampil tanpa undangan, saat dihindari, atau tanggal lewat', () => {
        const today = '2026-12-29';

        expect(invitationLink(detail('ngaben'), today)).toBeNull();
        expect(invitationLink(detail('membangun-rumah'), today)).toBeNull();
        expect(invitationLink(detail('mepandes', 'avoid'), today)).toBeNull();
        expect(
            invitationLink(
                detail('mepandes', 'recommended', '2026-12-28'),
                today,
            ),
        ).toBeNull();
        expect(
            invitationLink(detail('mepandes', 'consideration', today), today),
        ).not.toBeNull();
    });

    test('tombol di layar membuka situs undangan', async () => {
        const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
        const button = await invitationButton(detail('pawiwahan'));

        expect(button?.props.label).toBe('Buat undangan pawiwahan');
        await act(async () => button?.props.onPress());
        expect(open).toHaveBeenCalledWith(
            'https://undangan.balisantih.com/undangan/pernikahan?dari=wariga',
        );
        expect(await invitationButton(detail('melaspas'))).toBeUndefined();
        open.mockRestore();
    });
});

import type { DewasaDetail } from '@/types/domain';
import { makassarToday } from '@/utils/dateRange';

const SITE = 'https://undangan.balisantih.com';

/** Kegiatan yang punya undangan digital; kegiatan lain tidak menampilkan tombol. */
const INVITATIONS: Record<string, { label: string; path: string }> = {
    'manusa-yadnya': { label: 'Buat undangan upacara', path: 'template' },
    mepandes: { label: 'Buat undangan mepandes', path: 'undangan/mepandes' },
    pawiwahan: {
        label: 'Buat undangan pawiwahan',
        path: 'undangan/pernikahan',
    },
};

/** Null bila tanggalnya sebaiknya dihindari, sudah lewat, atau kegiatannya tanpa undangan. */
export function invitationLink(
    detail: Pick<DewasaDetail, 'activity' | 'date' | 'status'>,
    today = makassarToday(),
) {
    const invitation = INVITATIONS[detail.activity.slug];
    if (!invitation || detail.status === 'avoid' || detail.date < today) {
        return null;
    }
    return {
        label: invitation.label,
        url: `${SITE}/${invitation.path}?dari=wariga`,
    };
}

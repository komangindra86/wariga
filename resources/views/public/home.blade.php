@extends('layouts.public')

@section('title', 'Wariga Bali Santih')

@section('content')
    <section class="mx-auto grid min-h-[68vh] max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
            <p class="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-santih-500">Bali Santih</p>
            <h1 class="max-w-xl text-4xl font-bold leading-tight text-santih-900 sm:text-6xl">Konsultan Wariga digital yang mudah dipahami.</h1>
            <p class="mt-6 max-w-xl text-lg leading-8 text-stone-600">Wariga Bali Santih membantu masyarakat memahami Kalender Bali, mencari Dewasa Ayu, dan melihat alasan setiap rekomendasi secara transparan.</p>
            <div class="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                Informasi Wariga tidak dimaksudkan sebagai kepastian mutlak. Untuk upacara penting, konsultasikan dengan sulinggih, pemangku, atau ahli Wariga.
            </div>
        </div>
        <div class="rounded-3xl bg-santih-900 p-8 text-white shadow-2xl shadow-stone-300/60">
            <p class="text-sm font-medium text-amber-200">Mesin Wariga yang dapat dijelaskan</p>
            <h2 class="mt-3 text-2xl font-semibold">Perhitungan, sumber, dan tingkat keyakinan tampil terbuka</h2>
            <p class="mt-4 leading-7 text-stone-300">Aplikasi menggabungkan siklus Wariga, kalender lunar Pengalantaka, dan basis pengetahuan Ala-Ayuning Dewasa. Setiap hasil membedakan data terverifikasi dari hasil perhitungan serta menjelaskan faktor pendukung dan hal yang perlu dipertimbangkan.</p>
        </div>
    </section>

    <section class="border-t border-stone-200 bg-white" aria-labelledby="undangan">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
            <div>
                <h2 id="undangan" class="text-2xl font-semibold text-santih-900">Sudah menemukan hari baiknya?</h2>
                <p class="mt-4 max-w-xl leading-7 text-stone-600">Buat undangan digitalnya di Undangan Bali Santih. Pilih desain bernuansa Bali, isi nama, tanggal, dan lokasi, lalu bagikan lewat WhatsApp. Ada desain gratis lewat aplikasi Android.</p>
                <a href="https://undangan.balisantih.com/template" class="mt-6 inline-flex rounded-xl bg-santih-900 px-5 py-3 text-sm font-semibold text-white">Lihat desain undangan</a>
            </div>
            <ul class="grid gap-3 sm:grid-cols-2">
                @foreach ([
                    'pernikahan' => 'Undangan pawiwahan',
                    'mepandes' => 'Undangan metatah',
                    'otonan' => 'Undangan otonan',
                    'tigang-sasih' => 'Undangan tiga bulanan',
                ] as $page => $label)
                    <li><a href="https://undangan.balisantih.com/undangan/{{ $page }}" class="block rounded-2xl border border-stone-200 p-4 font-semibold text-santih-900 hover:text-santih-700">{{ $label }}</a></li>
                @endforeach
            </ul>
        </div>
    </section>
@endsection

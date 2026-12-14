<!--
    A página Feriados, no endereço /feriados.
    Chama a ação da store quando abre; enquanto carrega, mostra
    blocos cinza piscando.
-->
<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { formatarData } from '../agenda.js';
import { useFeriadosStore } from '../stores/feriados.js';

const feriadosStore = useFeriadosStore();
const { feriados, carregando, erro } = storeToRefs(feriadosStore);
const { buscarFeriados } = feriadosStore;

// Hoje no formato 2026-12-13 (o 'sv-SE' devolve nesse formato, na hora local).
const hoje = new Date().toLocaleDateString('sv-SE');

// Só os que ainda vão acontecer.
const proximos = computed(() => feriados.value.filter((feriado) => feriado.date >= hoje));

onMounted(() => {
    buscarFeriados(new Date().getFullYear());
});
</script>

<template>
    <main class="mx-auto max-w-5xl px-5 py-8">
        <h2 class="m-0 text-2xl font-bold">Feriados</h2>
        <p class="mt-1 text-gray-600">Os feriados nacionais que ainda vão acontecer.</p>

        <!-- Carregando: blocos cinza piscando -->
        <div v-if="carregando" class="mt-6 space-y-2">
            <div v-for="n in 4" :key="n" class="h-12 animate-pulse rounded-lg bg-gray-200"></div>
        </div>

        <p v-else-if="erro" class="mt-6 text-red-600">{{ erro }}</p>

        <ul v-else class="mt-6 list-none space-y-2 p-0">
            <li v-for="feriado in proximos" :key="feriado.date" class="flex justify-between rounded-lg border border-gray-200 bg-white px-4 py-3">
                <span class="font-bold">{{ feriado.name }}</span>
                <span class="text-gray-500">{{ formatarData(feriado.date) }}</span>
            </li>
            <li v-if="proximos.length === 0" class="text-gray-500 italic">Nenhum feriado pela frente neste ano.</li>
        </ul>
    </main>
</template>
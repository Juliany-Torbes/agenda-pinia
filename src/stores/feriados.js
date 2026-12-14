/* ===========================================================
   A store dos feriados: busca na BrasilAPI.
   =========================================================== */
import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useFeriadosStore = defineStore('feriados', () => {
    const feriados = ref([]);
    const carregando = ref(false);
    const erro = ref('');

    async function buscarFeriados(ano) {
        carregando.value = true;
        erro.value = '';
        try {
            const resposta = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
            if (!resposta.ok) {
                throw new Error('Resposta ' + resposta.status);
            }
            feriados.value = await resposta.json();
        } catch (e) {
            erro.value = 'Não foi possível carregar os feriados.';
        } finally {
            carregando.value = false;
        }
    }

    return { feriados, carregando, erro, buscarFeriados };
});
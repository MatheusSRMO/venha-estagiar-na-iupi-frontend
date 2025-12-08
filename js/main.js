import state from './state.js';
import { DATE_INPUT } from './dom.js';
import { loadTransactionsFromStorage, loadThemeFromStorage } from './utils/storage.js';
import { applyTheme } from './components/theme.js';
import { renderTransactionList } from './components/transactionList.js';
import { updateBalanceDisplay } from './services/balance.js';
import { setupEventListeners } from './events.js';


function init() {
    // Carrega o tema salvo
    const savedTheme = loadThemeFromStorage();
    applyTheme(savedTheme);
    
    // Carrega as transações (do localStorage ou mock)
    state.transactions = loadTransactionsFromStorage();
    
    // Define a data padrão do formulário como hoje
    if (DATE_INPUT) {
        DATE_INPUT.valueAsDate = new Date();
    }
    
    // Configura os event listeners
    setupEventListeners();
    
    // Renderiza a lista e atualiza os saldos
    renderTransactionList();
    updateBalanceDisplay();
}

// Inicia a aplicação quando o DOM estiver pronto
init();

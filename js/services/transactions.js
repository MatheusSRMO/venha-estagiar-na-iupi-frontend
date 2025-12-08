import state from '../state.js';
import { saveTransactionsToStorage } from '../utils/storage.js';
import { renderTransactionList } from '../components/transactionList.js';
import { updateBalanceDisplay } from './balance.js';

/**
 * Adiciona uma nova transação à lista.
 * Gera um ID único baseado no timestamp atual.
 * @param {Object} transactionData - Dados da nova transação (description, amount, type, date).
 */
export function addTransaction(transactionData) {
    const newTransaction = {
        id: Date.now(), // ID único baseado no timestamp
        description: transactionData.description,
        amount: parseFloat(transactionData.amount),
        date: transactionData.date,
        type: transactionData.type
    };
    
    state.transactions.push(newTransaction);
    saveTransactionsToStorage(state.transactions);
    renderTransactionList();
    updateBalanceDisplay();
}

/**
 * Remove uma transação da lista pelo seu ID.
 * Atualiza o localStorage e re-renderiza a lista.
 * @param {number} id - ID da transação a ser removida.
 */
export function deleteTransaction(id) {
    state.transactions = state.transactions.filter(transaction => transaction.id !== id);
    saveTransactionsToStorage(state.transactions);
    renderTransactionList();
    updateBalanceDisplay();
}

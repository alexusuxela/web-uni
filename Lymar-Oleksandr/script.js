// Стани клітинки
const CELL_STATE = {
    CLOSED: 'closed',
    OPEN: 'open',
    FLAG: 'flag'
};

// Стани гри
const GAME_STATE = {
    IN_PROGRESS: 'у процесі',
    WIN: 'перемога',
    LOSE: 'поразка'
};

// Структура клітинки
function createCell(hasMine, minesAround, state = CELL_STATE.CLOSED) {
    return {
        hasMine: Boolean(hasMine), // чи є міна
        minesAround: Number(minesAround), // кількість сусідніх мін
        state // стан клітинки
    };
}

// Структура стану гри
const game = {
    rows: 4,
    cols: 4,
    mines: 3,
    state: GAME_STATE.IN_PROGRESS,
    field: [] // двовимірний масив клітинок
};

// Ініціалізація тестового поля 4x4
const testField = [
    [createCell(false, 1), createCell(true, 0), createCell(false, 1), createCell(false, 0)],
    [createCell(false, 1), createCell(false, 1), createCell(false, 1), createCell(true, 0)],
    [createCell(false, 0), createCell(false, 1), createCell(false, 1), createCell(false, 1)],
    [createCell(false, 0), createCell(false, 0), createCell(false, 0), createCell(false, 0)]
];

game.field = testField;

console.log('Стан гри:', game);

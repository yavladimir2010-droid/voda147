// Подключаем Mini App
const tg = window.Telegram.WebApp;

// Расширяем окно
tg.expand();

// Кнопка "Заказать"
document.getElementById("order").onclick = () => {
    if (!tg.initDataUnsafe) {
        alert("⚠ Откройте Mini App через Telegram!");
        return;
    }

    // Отправляем данные боту
    tg.sendData(JSON.stringify({
        product: "Вода 19 литров",
        amount: 1,
        user: tg.initDataUnsafe.user
    }));

    // Закрываем Mini App после отправки
    tg.close();
};

import { DateTime } from 'luxon'

export const FAMILY = ['Ю', 'А', 'Г']
export const LOCALE = 'uk-UA'
// Printed once a year, ahead of time.
export const YEAR = DateTime.now().year + 1

// First-run contents of the page's date fields; edits are kept in the browser.
// Moving dates (Easter, Mother's Day, Hanukkah…) are for 2027.
export const HOLIDAY_DATES = `01.01 Новий рік
02.05 Великдень
28.06 День Конституції
24.08 День Незалежності
25.12 Різдво`

export const OUR_DATES = `04.04 ДН Юра
24.09 ДН Аня
03.05 ДН Гліб
03.03.2023 День Зустрічі
25.12.2024 День Весілля`

export const RELATIVE_DATES = `05.01 мама Юри
03.06 ДН Рома
03.08 ДН Міша
05.12 Кирил
19.11 мама Ані
28.07 Паша
03.02 Тюля
26.10 Арік
19.03 Юля 🇺🇸`

export const EXTRA_DATES = `14.02 День закоханих
28.03 Католицький Великдень
04.05 May the 4th
09.05 День матері
20.05 День вишиванки
25.05 День рушника
04.07 🇺🇸 День незалежності
02.10 Єврейський Новий рік
31.10 Гелловін
25.11 День подяки
06.12 День святого Миколая
25.12 Ханука
01.10 День захисників і захисниць
08.05 День памʼяті`

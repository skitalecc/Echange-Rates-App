import {roundFiveDigits} from './helper.js'

const firstSelect = document.querySelector('[data-first-select]')
const secondSelect = document.querySelector('[data-second-select]')
const swapBtn = document.querySelector('[data-swap-btn]')
const comparisonInfo = document.querySelector('[data-comprasion-info]')
const firstInput = document.querySelector('[data-first-input]')
const secondInput = document.querySelector('[data-second-input]')

const BASE_URL = 'https://open.er-api.com/v6/latest'
const POPULAR_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'RUB']
const FIRST_DEFAULT_CURRENCY = 'USD'
const SECOND_DEFAULT_CURRENCY = 'RUB'

let rates = {}


firstInput.addEventListener('input', () => {
    secondInput.value = roundFiveDigits(firstInput.value * rates[secondSelect.value])
})

secondInput.addEventListener('input', () => {
    firstInput.value = roundFiveDigits(secondInput.value / rates[secondSelect.value])
})

firstSelect.addEventListener('change', () => updateExchangeRates())
secondSelect.addEventListener('change', () => renderInfo())

swapBtn.addEventListener('click', () => {
    const prev = firstSelect.value

    firstSelect.value = secondSelect.value
    secondSelect.value = prev

    updateExchangeRates()
})

const updateExchangeRates = async () => {
    try {
        const response = await fetch(`${BASE_URL}/${firstSelect.value}`)
        const data = await response.json()

        rates = data.rates
        renderInfo()
    } catch (error) {
        console.log(error.message)
    }

}

const renderInfo = () => {
    comparisonInfo.textContent = `1 ${firstSelect.value} = ${rates[secondSelect.value]} ${secondSelect.value}`

    firstInput.value = rates[secondSelect.value]
    secondInput.value = rates[secondSelect.value]
}

const populateSelects = () => {
    // firstSelect.innerHTML = ''
    // secondSelect.innerHTML = ''
    //
    // for (const currency of Object.keys(rates)) {
    //     firstSelect.innerHTML += `
    //         <option value="${currency}" ${currency === FIRST_DEFAULT_CURRENCY ? 'selected' : ''}>${currency}</option>
    //     `
    //     secondSelect.innerHTML += `
    //         <option value="${currency}" ${currency === SECOND_DEFAULT_CURRENCY ? 'selected' : ''}>${currency}</option>
    //     `
    // }
    const all = Object.keys(rates).sort()
    const popular = POPULAR_CURRENCIES.filter(c => all.includes(c))
    const rest = all.filter(c => !popular.includes(c))

    console.log(all,popular,rest)

    const buildOptions = (selectedCode, list) =>
        list.map(code => `<option value="${code}" ${code === selectedCode ? 'selected' : ''}>${code}</option>`).join('')

    const firstPopular = buildOptions(FIRST_DEFAULT_CURRENCY, popular)
    const firstRest = buildOptions(FIRST_DEFAULT_CURRENCY, rest)
    const secondPopular = buildOptions(SECOND_DEFAULT_CURRENCY, popular)
    const secondRest = buildOptions(SECOND_DEFAULT_CURRENCY, rest)

    firstSelect.innerHTML = `
        <optgroup label="Popular">
            ${firstPopular}
        </optgroup>
        <optgroup label="Others">
            ${firstRest}
        </optgroup>
    `
    secondSelect.innerHTML = `
        <optgroup label="Popular">
            ${secondPopular}
        </optgroup>
        <optgroup label="Others">
            ${secondRest}
        </optgroup>
    `

}

const getInitialRates = async () => {
    try {
        const response = await fetch(`${BASE_URL}/${FIRST_DEFAULT_CURRENCY}`)
        const data = await response.json()

        rates = data.rates
        populateSelects()
        renderInfo()
    } catch (error) {
        console.error(error.message)
    }
}


getInitialRates()







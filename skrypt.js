document.addEventListener('DOMContentLoaded', () => dataMin(0))
    
function dataMin(numer) {
    const inputDate = document.getElementsByClassName('data')[numer]
    const data = new Date()

    const year = data.getFullYear()
    const month = String(data.getMonth() + 1).padStart(2, '0')
    const day = String(data.getDate()).padStart(2, '0')

    inputDate.min = `${year}-${month}-${day}`
    inputDate.value = `${year}-${month}-${day}`
}

function zmiana(numer) {
    let czas = parseInt(document.getElementById(`czas${numer}`).value)
    let trudnosc = parseInt(document.getElementById(`trudnosc${numer}`).value)
    const input = document.getElementById(`ilosc${numer}`)

    input.value=`${Math.floor((czas+trudnosc)/2)}`
}
let licznik=2
function dodajWiersz() {
    

    const tbody = document.getElementById('tbody')

    const tr = document.createElement('tr')

    for (let i = 0; i < 6; i++) {
        const td = document.createElement('td')
        if (i==0) {
            td.innerHTML=`<input type="text" pattern="^([A-Z][a-zęółśążźćń]\s){2,30}$" id="nazwa${licznik}">`
        }
        if (i==1) {
            td.innerHTML=`
                <select name="przedmiot${licznik}" id="przedmiot${licznik}">
                    <option value="polski">Polski</option>
                    <option value="angielski">Angielski</option>
                    <option value="niemiecki">Niemiecki</option>
                    <option value="matematyka">Matematyka</option>
                    <option value="informatyka">Informatyka</option>
                    <option value="pai">PAI</option>
                    <option value="historia">Historia</option>
                    <option value="geografia">Geografia</option>
                    <option value="sbd">SBD</option>
                    <option value="abd">ABD</option>
                </select>`
        }
        if (i==2) {
            td.innerHTML=`<input type="date" id="data${licznik}" class="data">`
        }
        if (i==3) {
            td.innerHTML=`<input type="range" min="1" max="5" value="1" id="trudnosc${licznik}" oninput="zmiana(${licznik})">`
        }
        if (i==4) {
            td.innerHTML=`<input type="range" min="1" max="5" value="1" id="czas${licznik}" oninput="zmiana(${licznik})">`
        }
        if (i==5) {
            td.innerHTML=`<input type="text" id="ilosc${licznik}" readonly value='1'>`
        }
        tr.appendChild(td)
    }
    tbody.appendChild(tr)
    dataMin(licznik-1)
    licznik+=1
}

function usunWiersz() {
    const tbody = document.getElementById("tbody")
    if (tbody.rows.length > 2) {
        tbody.deleteRow(-1)
        licznik--
    }
}
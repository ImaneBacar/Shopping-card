const items = document.getElementsByClassName('item');
const totalsTag = document.getElementsByClassName("total")[0];
let totalPrice = 0;

for (let i = 0; i < items.length; i++) {

    const deleteTag = items[i].children[0].children[1].children[4].children[0];
    const likeTag = items[i].children[0].children[1].children[4].children[1];
    const plus = items[i].children[0].children[1].children[3].children[0];
    const minus = items[i].children[0].children[1].children[3].children[2];
    const qyts = items[i].children[0].children[1].children[3].children[1];
    const priceUnitTag = items[i].children[0].children[1].children[2];
    let qyt = qyts.textContent;
    let priceUnit = enleveDollars(priceUnitTag.textContent);
    plus.addEventListener('click', function () {
        qyts.innerHTML = ++qyt;
        totalUnit = qyt * priceUnit;
        totalPrice += totalUnit;
        totalsTag.innerHTML = totalPrice;
    })
    minus.addEventListener('click', function () {
        if (qyt > 0) {
            totalUnit = qyt * priceUnit;
            totalPrice -= totalUnit;
            qyts.innerHTML = --qyt;
            totalsTag.innerHTML = totalPrice;
        }
    })

    likeTag.addEventListener('click', function () {
        const styles = window.getComputedStyle(items[i]);
        const couleurFond = styles.backgroundColor;
        console.log(couleurFond);
        
        console.log(couleurFond);
        if (couleurFond == "rgba(0, 0, 0, 0)") {
            items[i].style.backgroundColor='green'
        }     
        if (couleurFond != "rgba(0, 0, 0, 0)") {
            items[i].style.backgroundColor="rgba(0, 0, 0, 0)"
        }      



    })

    deleteTag.addEventListener('click',function(){
        items[i].setAttribute("style","display : none")
    })
}

function enleveDollars(priceUnitString) {
    let unitInteger = "";
    for (let i = 0; i < priceUnitString.length; i++) {
        if (priceUnitString[i] == "$") {
            break;
        }
        unitInteger += priceUnitString[i];
    }

    return Number(unitInteger);
}
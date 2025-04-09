
let fastbackward = document.getElementById('fast-backward');
fastbackward.addEventListener('click', fastBackwardFunction);

function fastBackwardFunction(){
    let selectAll = document.querySelectorAll('#one input[type="checkbox"]');
    // console.log(selectAll);
    for(var i=0 ; i<selectAll.length ; i++){
        selectAll[i].parentElement.style.display = "none";
    }
    let addingPlace = document.getElementById('one');

    for(var i=0 ; i<selectAll.length ; i++){
        selectAll[i].parentElement.style.display = 'block';
        selectAll[i].checked = false;
        addingPlace.appendChild(selectAll[i].parentElement);
    }
    //checkForDisable(selectAll.length, addingPlace.querySelectorAll("#two input[type='checkbox']").length);

    let a = document.getElementById("one").querySelectorAll('#one input[type="checkbox"]').length;
    let b = document.getElementById("two").querySelectorAll('#two input[type="checkbox"]').length;

    checkForDisable(a, b);
}

let backward = document.getElementById('backward');
backward.addEventListener('click', backwardFunction);

function backwardFunction(){
    let checked = document.querySelectorAll('input[type="checkbox"]:checked');
    for(var i=0 ; i<checked.length ; i++){
        checked[i].parentElement.style.display = 'none';
    }

    let addingPlace = document.getElementById('one');
    for(let i=0 ; i<checked.length ; i++){
        checked[i].parentElement.style.display = 'block';
        checked[i].checked = false;
        addingPlace.appendChild(checked[i].parentElement);
    }
    // checkForDisable(selectAll.length, addingPlace.querySelectorAll("#two input[type='checkbox']").length);


    let a = document.getElementById("one").querySelectorAll('#one input[type="checkbox"]').length;
    let b = document.getElementById("two").querySelectorAll('#two input[type="checkbox"]').length;

    checkForDisable(a, b);
}




let fastforward = document.getElementById('fast-forward');
fastforward.addEventListener('click', moveAllForward);
function moveAllForward(){
    let checkAll = document.querySelectorAll('#one input[type="checkbox"');
    for(var i=0 ; i<checkAll.length ; i++){
        checkAll[i].parentElement.style.display = 'none';
    }
    let addingPlace = document.getElementById('two');
    for(var i=0 ; i<checkAll.length ; i++){
        checkAll[i].parentElement.style.display = 'block';
        checkAll[i].checked = false;
        addingPlace.appendChild(checkAll[i].parentElement);
    }
    
    // checkForDisable(addingPlace.querySelectorAll("#one input[type='checkbox']").length, checkAll.length);


    let a = document.getElementById("one").querySelectorAll('#one input[type="checkbox"]').length;
    let b = document.getElementById("two").querySelectorAll('#two input[type="checkbox"]').length;

    checkForDisable(a, b);
}


let forward = document.getElementById('forward');

forward.addEventListener('click', actionFunction);

function actionFunction(){
    let checked = document.querySelectorAll('input[type="checkbox"]:checked');
    for(var i=0 ; i<checked.length ; i++){
        checked[i].parentElement.style.display = 'none';
    }
    let addingPlace = document.getElementById('two');
    for(var i=0 ; i<checked.length ; i++){
        checked[i].checked = false;
        checked[i].parentElement.style.display = 'block';
        addingPlace.appendChild(checked[i].parentElement);
    }
    let a = document.getElementById("one").querySelectorAll('#one input[type="checkbox"]').length;
    let b = document.getElementById("two").querySelectorAll('#two input[type="checkbox"]').length;

    checkForDisable(a, b);
}


function checkForDisable(firstLength, secondLength){
    if(firstLength < 8 && secondLength<8){
        fastbackward.disabled = false;
        backward.disabled = false;
        forward.disabled = false;
        fastforward.disabled = false;
    }
    else if(firstLength == 8){
        fastbackward.disabled = true;
        backward.disabled = true;
    }
    else if(secondLength==8){
        fastforward.disabled = true;
        forward.disabled = true;
    }
}
checkForDisable(8, 0);
// Printing X or O
let turn = 'O';
let total_moves = 0;
// Array indexes which can have the same winner
let winner = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]

const array_check = new Array(9).fill('E');

function champion(){
    for(let [index0,index1,index2] of winner)
    {
        if(array_check[index0]!='E' && array_check[index0] === array_check[index1] && array_check[index1] === array_check[index2])
            return 1;
    }
    return 0;
};

const print = (event) =>{
        const element = event.target;
        if(array_check[element.id] === 'E'){
        total_moves++;
        if(turn === 'O'){
            element.innerHTML = 'O';
            array_check[element.id] = 'O';
            if(champion()){
                document.getElementById('winningMessage').innerHTML = "Winner is O."
                board.removeEventListener('click',print);
                return;
            }
            turn = 'X'; 
        }
        else{
            element.innerHTML = 'X';
            array_check[element.id] = 'X';
            if(champion()){
                document.getElementById('winningMessage').innerHTML = "Winner is X."
                board.removeEventListener('click',print);
                return;
            };
            turn = 'O';
        }
    if(total_moves == 9){
       document.getElementById('winningMessage').innerHTML = "Match is draw."
    }
}
};
const board = document.querySelector('.board');
board.addEventListener('click',print);

const restart = document.getElementById("restartButton");
restart.addEventListener(() =>{
        const celle = document.getElementsByClassName('cell');
        Array.from(celle).forEach((value) =>{
            value.innerHTML = " ";
        })
})
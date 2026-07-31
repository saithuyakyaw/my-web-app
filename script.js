function check(){

let name =
document.getElementById("name").value;


if(name==""){

document.getElementById("result").innerHTML =
"名前を入力してください";

}

else{

document.getElementById("result").innerHTML =
name+"さん、明日の持ち物を確認しましょう！🎒";

}

}
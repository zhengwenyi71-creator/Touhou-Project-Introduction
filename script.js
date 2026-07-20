function show(id){

    let box=document.getElementById(id);


    if(box.style.display==="block"){

        box.style.display="none";

    }

    else{

        box.style.display="block";

    }

}



// 簡單歡迎動畫

window.onload=function(){

    console.log(
    "幻想鄉歷史 Alpha 啟動 🌸"
    );

}
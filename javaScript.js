async function fetchData(){
    let data = await fetch("./data.json")
    let res = await data.json();
    console.log(res);
}

console.log("hh");


fetchData()
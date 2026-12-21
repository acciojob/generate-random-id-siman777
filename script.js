function makeid(l) {
  let arr=[];
	for(let i=0;i<l;i++){
		let ascii=Math.floor((Math.random()+30)*50);
		arr.push(String.fromCharCode(ascii));
	}
    console.log(arr);
}



// Do not change the code below.
// const l = prompt("Enter a number.");
// alert(makeid(l));

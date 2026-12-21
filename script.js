function makeid(l) {
	let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
	  let ans="";
	for(let i=0;i<l;i++){
		let index=Math.floor(Math.random()*chars.length);
		ans+=chars[index]
	}
    return ans;
}



// Do not change the code below.
// const l = prompt("Enter a number.");
// alert(makeid(l));

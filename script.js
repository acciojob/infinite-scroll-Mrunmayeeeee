//your code here!

let item=document.getElementById("infi-list");
let count=0;
for(let i=0;i<10;i++){
	let newn=document.createElement("li");
	count++;
	newn.textContent="Item "+count ;
	item.appendChild(newn);

}
item.addEventListener("scroll",function(){
	 if (item.scrollTop + item.clientHeight >= item.scrollHeight) {
		 for(let i=0;i<2;i++){
			 count++;
			 		 let newn=document.createElement("li");
			 newn.textContent="Item"+count;
			 item.appendChild(newn);
		 }
		 

    }
	
})

	
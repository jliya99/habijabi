let cart=[];
function addToCart(name,price){cart.push({name,price});renderCart();}
function renderCart(){const c=document.getElementById('cart-items');const t=document.getElementById('total');c.innerHTML='';let total=0;cart.forEach((i,idx)=>{total+=i.price;const li=document.createElement('li');li.textContent=`${i.name} - ${i.price}`;const btn=document.createElement('button');btn.textContent='Remove';btn.onclick=()=>{removeFromCart(idx)};li.appendChild(btn);c.appendChild(li);});t.textContent=total;}
function removeFromCart(idx){cart.splice(idx,1);renderCart();}
function placeOrder(){if(cart.length===0){alert("Your cart is empty!");}else{alert("Order placed successfully!");cart=[];renderCart();}}

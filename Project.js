let Product=[
{
    id:1,
    productName:"Toner",
    image:"https://tse4.mm.bing.net/th/id/OIP.n_CYMRRz3mAk4WbYD1JORAHaHa?r=0&w=1161&h=1161&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:400,
    rating:3.5,
    color:"white",
    stock:100,
},
{
    id:2,
    productName:"Moisturizer",
    image:"https://images-na.ssl-images-amazon.com/images/I/61YbZQGfCXL.jpg",
    price:200,
    rating:3,
    color:"Sandal",
    stock:80,
},
{
    id:3,
    productName:"Sunscreen",
    image:"https://th.bing.com/th/id/OIP.3Yg_voMfr3nxGJaVts6OFQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:300,
    rating:4,
    color:"White",
    stock:150,
},


{
    id:4,
    productName:"Conclear",
    image:"https://images.matas.dk/encode/3600531465247_20240909161929.jpg",
    price:450,
    rating:4.2,
    color:"beige",
    stock:50,
},
{
    id:5,
    productName:"foundation",
    image:"https://i5.walmartimages.com/seo/Maybelline-Fit-Me-Matte-Poreless-Liquid-Foundation-Makeup-238-Rich-Tan-1-fl-oz_c2c0ccfc-8e83-4dbc-bafe-52f598f93184.5eaa35cce34bb0ba3c9d5617026a4181.jpeg",
    price:399,
    rating:4.2,
    color:"sandal",
    stock:50, 
},
{
id:6,
    productName:"compact",
    image:"https://tse1.mm.bing.net/th/id/OIP.MmiQ9QSYCHe9gLdknUHSvQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:299,
    rating:3.8,
    color:"sandal",
    stock:550,
    
},
{

id:7,
    productName:"Blush",
    image:"https://th.bing.com/th/id/OIP.yk0_gjbofyCvVdmlYrdauAHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:200,
    rating:3,
    color:"pink",
    stock:30, 
},
{
    id:8,
    productName:"Lipliner",
    image:"https://tse1.explicit.bing.net/th/id/OIP.BKmrF4obQIXfc4SJy2TVOwHaHa?r=0&w=1200&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:250,
    rating:4,
    color:"Brown",
    stock:20, 
},
{
    id:9,
    productName:"Lipstick",
    image:"https://th.bing.com/th/id/OIP.02ejgsvK1lw_AT5grQAA0AHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    price:499,
    rating:4.5,
    color:"Cherry Red",
    stock:60,

},
{
    id:10,
    productName:"Makeup Fixer",
    image:"https://i.pinimg.com/originals/d2/71/d6/d271d6f85b0ed4b8ff813935dcf5bbb5.jpg",
    price:400,
    rating:3.8,
    color:"White",
    stock:70, 
}

]

let root=document.getElementById('root');

let result=Product.map((ele)=>
{ return `
    <section>
    <h1>${ele.productName}</h1>
    <img src="${ele.image}"/>
    <h3>Rating:${"⭐".repeat(ele.rating)}</h3>
    
    
    </section>
    
    
    `;

});
root.innerHTML=result;


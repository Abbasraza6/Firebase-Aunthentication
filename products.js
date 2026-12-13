import { addDoc, collection, db, getAuth, getDocs } from './firebaseConfig.js'


let auth = getAuth();
let products = [];

let addProduct = async() => {
    try {
        let currentUser = auth.currentUser;
        let pTitle = document.querySelector("#title-inp")
        let pPrice = document.querySelector("#price-inp")
        let pCategory = document.querySelector("#category-inp")

        let productData = {
            title: pTitle.value,
            price: pPrice.value,
            category: pCategory.value,
            p_id: new Date().getTime() + Math.floor(Math.random() * 999 + 999),
            user_id: currentUser.uid,
        }

        console.log(productData)
        await addDoc(collection(db, "products"), productData)
        console.log("successfully added a new product")

    } catch (error) {
        console.error(error)
    }
}

let getAllProducts = async ()=>{
    try {
        let allProductsArray = await getDocs(collection(db, "products"));
        allProductsArray.forEach((doc) => {
            // products = [...products, doc.data()];
            products.push(doc.data());
        });        

        console.log(products)
    } catch (error) {
        console.error(error)
    }
}
getAllProducts()




document.querySelector("#add-product").addEventListener("click", () => {
    addProduct()
})
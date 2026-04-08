const fullname = document.querySelector("#fullname")
const gender = document.querySelector("#gender")
const email = document.querySelector("#email")
const phone = document.querySelector("#phone")

fullname.innerHTML = "Loading..."
gender.innerHTML = "Loading..."
email.innerHTML = "Loading..."
phone.innerHTML = "Loading..."

async function generate(){
    const res= await fetch('https://randomuser.me/api/')
    const data = await res.json()
    const user = data.results[0]
    pic.src = user.picture.large

    fullname.innerHTML = `${user.name.title}. ${user.name.first} ${user.name.last}`
    gender.innerHTML = user.gender
    email.innerHTML = user.email
    phone.innerHTML = user.phone
}
generate()

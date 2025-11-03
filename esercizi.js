// Crea una classe User per la creazione di oggetti di tipo "utente". Il suo costruttore dovrà inizializzare ogni oggetto utente con i seguenti attributi:
// firstName, lastName, age, location
// Aggiungi alla classe User anche un metodo che restituisca il confronto con l'età di un'altra persona. Ad esempio, date due istanze della classe utente "x" e "y" inizializzate con le proprietà sopra descritte, il metodo dovrà restituire una frase simile a "x è più vecchio di y" a seconda del  risultato del confronto.
// Crea degli oggetti a partire dalla classe User e verifica che la comparazione tra le età funzioni correttamente.

class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName
    this.lastName = _lastName
    this.age = _age
    this.location = _location
  }
  compareAge(otherUser) {
    if (this.age > otherUser.age) {
      return `${this.firstName} è più vecchio di ${otherUser.firstName}`
    } else if (this.age < otherUser.age) {
      return `${this.firstName} è più giovane di ${otherUser.firstName}`
    } else {
      return `${this.firstName} e ${otherUser.firstName} hanno la stessa età`
    }
  }
}

const user_x = new User("Rory", "Gilmore", 16, "Stars Hollow")
const user_y = new User("Lorelay", "Gilmore", 32, "Stars Hollow")

console.log(user_x.compareAge(user_y))
console.log(user_y.compareAge(user_x))

// ESERCIZIO 2
// Crea un form per la creazione di oggetti "Pet" (animali domestici). La classe Pet dovrà essere dotata delle seguenti proprietà:
// petName, ownerName, species (cane, gatto, coniglio, ecc.), breed (labrador, soriano, nano, ecc.)
// Nella classe che utilizzerai per creare questi oggetti aggiungi anche un metodo che restituisca true se due animali condividono lo stesso padrone.
// Crea, raccogliendo i dati dal form, diverse istanze della classe Pet e mostrane i dati in una lista sottostante.

// classe per creare l'oggetto "Pet"
class Pet {
  constructor(_petName, _ownerName, _species, _breed) {
    this.petName = _petName
    this.ownerName = _ownerName
    this.species = _species
    this.breed = _breed
  }
  compareOwner(otherPet) {
    return this.ownerName === otherPet.ownerName
  }
}

const petNameInput = document.getElementById("pet-name")
const ownerNameInput = document.getElementById("owner-name")
const speciesInput = document.getElementById("species")
const breedInput = document.getElementById("breed")

const form = document.getElementById("pet_form")
const listaPets = document.getElementById("pet-list")
const pets = []

form.addEventListener("submit", (e) => {
  e.preventDefault()

  const petName = petNameInput.value
  const ownerName = ownerNameInput.value
  const species = speciesInput.value
  const breed = breedInput.value

  const newPet = new Pet(petName, ownerName, species, breed)
  pets.push(newPet)

  const li = document.createElement("li")
  li.textContent = `Nome: ${petName}, Proprietario: ${ownerName}, Specie: ${species}, Razza: ${breed}`
  listaPets.appendChild(li)

  // Confronto i padroni
  pets.forEach((pet) => {
    if (pet !== newPet && pet.compareOwner(newPet)) {
      console.log(
        `${pet.petName} e ${newPet.petName} hanno lo stesso padrone (${ownerName})`
      )
    }
  })

  form.reset()
})

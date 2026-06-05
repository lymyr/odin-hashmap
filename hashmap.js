import { LinkedList } from "./linked-list.js"

class HashMap {
    constructor(lf=0.75) {
        if (lf < 0.75 || lf > 1) {
            throw new Error("load factor must be greater than or equal to 0.75 and less than or equal to 1")
        }
        this.loadFactor = lf
        this.capacity = 16
        this.added = 0
        this.buckets = new Array(this.capacity)
    }
    hash(key) {
        let hashCode = 0;

        const primeNumber = 67;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.buckets.length;
        }

        return hashCode;
    }

    set(key, value) {
        const bucketIndex = this.hash(key)
        
        const bucket = this.buckets[bucketIndex]
        if (bucket == null)
            this.buckets[bucketIndex] = new LinkedList()
        this.buckets[bucketIndex].append([key, value])

        this.added += 1

        this.#grow()
    }

    get(key) {
        const bucketIndex = this.hash(key)
        if (this.buckets[bucketIndex] == null) return null
        else {
            let p = this.buckets[bucketIndex].head
            while (p != null) {
                if (p.value[0] == key) return p.value[1]
                p = p.nextNode
            }
            return null
        }
    }

    has(key) {
        const bucketIndex = this.hash(key)
        if (this.buckets[bucketIndex] == null) return false
        else {
            let p = this.buckets[bucketIndex].head
            while (p != null) {
                if (p.value[0] == key) return true
                p = p.nextNode
            }
            return false
        }
    }

    remove(key) {
        const bucketIndex = this.hash(key)
        if (this.buckets[bucketIndex] == null) return false
        else {
            if (this.buckets[bucketIndex].remove(key)) {
                this.added -= 1
                return true
            } else return false
        }
    }

    length() {
        return this.added
    }

    clear() {
        this.buckets = new Array(this.capacity)
        this.added = 0
    }

    keys() {
        const keys = []
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i] != null) {
                let p = this.buckets[i].head
                while (p != null) {
                    keys.push(p.value[0])
                    p = p.nextNode
                }
            }
        }
        return keys
    }

    values() {
        const values = []
        for (let i = 0; i < this.buckets.length; i++) {
             if (this.buckets[i] != null) {
                let p = this.buckets[i].head
                while (p != null) {
                    values.push(p.value[1])
                    p = p.nextNode
                }
            }
        }
        return values
    }

    entries() {
        const entries = []
        for (let i = 0; i < this.buckets.length; i++) {
             if (this.buckets[i] != null) {
                let p = this.buckets[i].head
                while (p != null) {
                    entries.push(p.value)
                    p = p.nextNode
                }
            }
        }
        return entries
    }

    #grow() {
        if ((this.added > Math.round(this.capacity * this.loadFactor))) {
            const entries = this.entries()
            this.capacity = this.capacity * 2
            this.clear()

            entries.forEach(entry => {
                this.set(entry[0], entry[1])
            })
        }
    }
}


console.log()

let idk

const test = new HashMap()
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log("Entries: ")
console.log(test.entries())

idk = 'jacket'
console.log(`test.get(${idk}): ${test.get(idk)}`)

// check for bucket growth e.g. 16 -> 32
console.log(`\nCapacity: ${test.capacity}`)
console.log(`Array Size: ${test.buckets.length}`)
console.log("Added: moon, silver")
test.set('moon', 'silver')
console.log(`Capacity: ${test.capacity}`)
console.log(`Array Size: ${test.buckets.length}`)

console.log("\nEntries: ")
console.log(test.entries()) // check for shuffling of entries once bucket expands

idk = 'dog'
console.log(`\ntest.get(${idk}): ${test.get(idk)}`)
idk = 'frog'
console.log(`test.get(${idk}): ${test.get(idk)}`)

console.log("\nEntries: ")
console.log(test.entries())
console.log(`Length: ${test.length()}`)

console.log(`\ntest.remove(${idk}): ${test.remove(idk)}`)
idk = 'frog'
console.log(`test.get(${idk}): ${test.get(idk)}`)
console.log(`Length: ${test.length()}`)

idk = 'alamat'
console.log(`\ntest.remove(${idk}): ${test.remove(idk)}`)

console.log(`Length: ${test.length()}`)

console.log("\nKeys: ")
console.log(test.keys())

console.log("\nValues: ")
console.log(test.values())

console.log("\nEntries: ")
console.log(test.entries())

test.clear()
console.log("\nHashmap cleared")

console.log("\nKeys: ")
console.log(test.keys())

console.log("\nValues: ")
console.log(test.values())

console.log("\nEntries: ")
console.log(test.entries())

console.log(`\nLength: ${test.length()}`)

console.log()
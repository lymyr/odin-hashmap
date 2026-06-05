// recycled code from previous assignment
class Node {
    constructor(data=null) {
        this.value = data;
        this.nextNode = null;
    }
}

class LinkedList {
    constructor() {
        this.head;
        this.tail;
    }
    init(data) {
        this.head = new Node(data);
        this.tail = this.head;
    }
    append(value) {
        if (!this.head) {
            this.init(value)
            return
        }

        // added for hashmap if key already exists
        let p = this.head
        while (p != null) {
            if (p.value[0] == value[0]) {
                console.log(`Updating value ${p.value[1]} -> ${value[1]} from key '${p.value[0]}'`)
                p.value[1] = value[1]
                return
            }
            p = p.nextNode
        }

        this.tail.nextNode = new Node(value);
        this.tail = this.tail.nextNode;
    }

    // added for hashmap remove using key
    remove(key) {
        if (this.head.value[0] == key) {
            const temp = this.head
            this.head = this.head.nextNode
            this.nextNode = temp.nextNode
            return true
        }
        let p = this.head
        while (p != null) {
            if (p.nextNode != null && p.nextNode.value[0] == key) {
                p.nextNode = p.nextNode.nextNode
                return true
            }
            p = p.nextNode
        }
        return false
    }
}

export {LinkedList}
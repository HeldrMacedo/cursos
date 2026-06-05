import { RegularCache } from "./cache/RegularCache";
import { SingletonCache } from "./cache/SingleCache";

const regularCache1 = new RegularCache();
const regularCache2 = new RegularCache();

regularCache1.set("name", "John");

console.log("Regular Cache 1", regularCache1.get("name"));
console.log("Regular Cache 2", regularCache2.get("name"));

console.log("São iguais?", regularCache1 === regularCache2);

const singletonCache1 = SingletonCache.getInstance();
const singletonCache2 = SingletonCache.getInstance();

singletonCache1.set("name", "John");

console.log("Singleton Cache 1", singletonCache1.get("name"));
console.log("Singleton Cache 2", singletonCache2.get("name"));

console.log("São iguais?", singletonCache1 === singletonCache2);
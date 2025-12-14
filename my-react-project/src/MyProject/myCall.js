
// 1.定义myCall方法
// 2. 设置this的调佣原函数
// 3.接受剩余参数并返回结果

function myCall (thisArg,...rest){
// thisArg的传入设置为this的对象
// this的原函数（原函数.myCall）
// 公共方法为了保持方法名的唯一性，要设置一个唯一的属性名去定义方法
const fun = Symbol('f');
thisArg[fun] = this;
const res = thisArg[fun](...rest);
delete thisArg[fun];
 return res;
}
// 可以把myCall绑定在Function上，这样所有的方法都可以调用
// Fuction.prototype.MyCall = myCall
export {
    myCall
}
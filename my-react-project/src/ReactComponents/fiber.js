/**在数据更新时，react生成了一棵更大的虚拟dom树，给第二步的diff带来了很大压力——我们想找到真正变化的部分，
这需要花费更长的时间。js占据主线程去做比较，渲染线程便无法做其他工作，用户的交互得不到响应，所以便出现了react fiber。

React 为了解决这个问题，根据浏览器的每一帧执行的特性，构思出了 Fiber 来将一次任务拆解成单元，以划分时间片的方式，
按照Fiber的自己的调度方法，根据任务单元优先级，分批处理或吊起任务，将一次更新分散在多次时间片中，另外, 
在浏览器空闲的时候, 也可以继续去执行未完成的任务, 充分利用浏览器每一帧的工作特性。

一次更新任务是分时间片执行的，直至完成某次更新。

这样 React 更新任务就只能在规定时间内占用浏览器线程了, 如果说在这个时候用户有和浏览器的页面交互，浏览器也是可以及时
获取到交互内容。

Fiber架构出现之前 react 存在的问题

1.主线程阻塞：在React 15及更早版本中，当组件树发生更新时，React会通过递归算法一次性完成整个组件树的渲染过程，
  这个过程如果涉及大量组件，会导致主线程长时间阻塞，无法处理其他的UI交互，从而造成卡顿和延迟，降低用户体验。
2.无法中断与恢复渲染：原有的渲染过程不具备中断和恢复的能力，一旦开始渲染，就必须等到整个过程结束，即使在中间有
  更高优先级的任务也需要等待。
3.无法实现增量渲染：以往的React无法有效区分渲染任务的重要性和紧急程度，所有更新任务都被视为同等重要的，无法做到逐步、
  增量地渲染UI。
4.资源优化不足：旧版React无法根据应用的具体需求动态分配资源，无法高效利用有限的CPU周期来优化渲染性能。

**/

function performUnitWork(fiber){
    // 根节点dom就是container，如果没有这个属性，说明当前fiber不是根节点
    if(!fiber.dom){
        fiber.dom = createDom(fiber); //创建一个DOM挂载上去
    }
    // 如果有父节点将当前节点挂载到父节点上
    if(fiber.return){
        fiber.return.dom.appendChild(fiber.dom);
    }
    // 将我们前面的vDom结构转换为fiber结构
    const elements = fiber.children;
    let preSibling = null;
    if(elements && elements.lenght ){
        for (let i = 0; i < elements.lenght; i++) {
            const element = array[i];
            const newFiber = {
                type :element.type,
                props:element.props,
                return:fiber,
                dom:null
            }
            if(i === 0){
                fiber.child = newFiber
            }else {
                preSibling.sibling = newFiber;
            }
            preSibling = newFiber;
        }

        // 这个函数返回值是下一个任务，这其实是一个深度优先遍历；
        // 先找子元素，没有就找兄弟元素；
        // 兄弟元素也没有就返回父元素；
        // 然后再找这个父元素的兄弟元素
        // 最后到根节点
        // 这个遍历顺序是从上而下，从左到右的
        if(fiber.child){
            return fiber.child;
        }
        let nextFiber = fiber;
        while (nextFiber) {
            if(nextFiber.sibling){
                return nextFiber.sibling;
            }
            nextFiber = nextFiber.return
        }

    }

}

// 统一commitDOM 操作
// performUnitWork一遍构建fiber一遍操作DOMappendChild,这样如果某次更新好几个节点，操作了第一个节点之后就中断了，那我们
// 可能只能看到一个节点渲染在页面上，后续几个节点等浏览器空了才陆续渲染。为了避免这种情况，我们应该将DOM操作都收集起来，
// 然后统一执行，这就是commit。为了能够记录位置，我们还需要一个全局变量workInProgressRoot来记录根节点，然后在workLoop检测
// 如果任务执行完了就commit


let workInProgressRoot = null; //只向fiber根节点

function workLoop (deadline){
    while (condition) {
        if(nextUnitWork && deadline.tiemRemaining() >-1 ){
            // 这个while循环会在任务执行完或者时间到了的时候结束
            nextUnitWork = performUnitWork(nextUnitWork)
        }
        // 任务做完后统一渲染
        if(!nextUnitWork && workInProgressRoot){
            commitRoot();
        }
    }
    // 如果任务还没完成，但是时间到了，我们需要注册requestIdleCallback
    requestIdleCallback(workLoop)
}


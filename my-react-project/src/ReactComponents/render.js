import React from "react";
import {jsxs as _jsxs} from 'react/jsx-runtime';

ReactDOM.render (<App/>,document.getElementById('root'));
const name = '张三'

const p = <p className="aaa">i am {name}</p>;

// 以上jsx代码经过react/jsx-runtime解析后，生成以下结构

// const p = jsxs ('p',{
//     children:['i am',name]
// })

{
    type:'p';
    config: {
        className:'aaa';
    };
    children:['i am',name]
};
// 通过调用React.createElement,生成以下结构代码,

{
    type:'p';
    props: {
        className:'aaa';
        children:['i am',name]
    };
};

// 再调用 ReactDOM.render (<App/>,document.getElementById('root'));中 render方法将虚拟Dom生成真是Dom放到容器中



function render(vDom,container){
    // 检查当前节点是文本还是对象
    let dom = null;
    if(typeof vDom !=='object'){
        dom = document.createTextNode(vDom);
    }else {
        dom = document.createElement(vDom.type)
    }
    // 将vDom上除了children以外的属性挂载到真正的dom上去

    if(vDom.props){
        Object.keys(vDom.props).filter(key=> key !=='children')
        .forEach(item => {
             dom[item] = vDom.props[item]
        })
    }
    if(vDom.props && vDom.props.children && vDom.props.children.lenght){
        vDom.props.children.forEach(child=>{
            render(child,dom)
        })
    }

    container.appendChild(dom);
    
}

function createElement (type,props,children){
    //核心逻辑不复杂，将参数塞到一个对象上返回就行；
    // children也要放到props里面去，这样我们在组件里面就能通过this.props.children,拿到子元素了
    return {
        type,
        props:{
            ...props,
            children,
        }
    }
}



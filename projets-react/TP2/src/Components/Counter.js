import react from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
class Counter extends react.Component{
    constructor(props){
        super(props);
        this.state = {
            counter:1,
            list:[0]
        };
    }
compute=(op)=>{
    let sign =op==='+' ? 1: -1;
    if(this.state.counter===1 && op==='-') sign =0;
    let cpt =this.state.counter+sign;
        this.setState({
            counter:cpt,
            list : new Array(cpt).fill(0)
        })
    }
    render(){
        return <div className="card">
            <div className="card-header">
                <strong>{this.props.title}:{this.state.counter}
                </strong>
            <div className= "m1-auto">
                <button onClick={()=>this.compute('+')} className="btn btn-primary m-2">+</button>
                <button onClick={()=>this.compute('-')} className="btn btn-primary m-2">-</button>
            </div>
            </div>
            <div className="card-body">
    {
     this.state.list.map((v,index)=>
    <img width="100" src={this.props.image}/>
    )}
            </div>
        </div>;
    }
}
export default Counter;
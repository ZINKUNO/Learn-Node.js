// event -> 

function emitter(){
    this.events={}
}
// [cb1,cb2,cb3];
emitter.prototype.on=function(type,cb){
    this.events[type]=this.events[type] || [];
    this.events[type].push(cb);
}
emitter.prototype.emit=function(type){
    if (this.events[type]){
        this.events[type].array.forEach(listner => {
            listner()
        });
    }
}

 module.exports=emitter;
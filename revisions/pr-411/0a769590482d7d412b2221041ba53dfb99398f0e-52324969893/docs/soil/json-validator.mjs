export default (()=>{
  function v0(value){return typeof value==="number"&&Number.isFinite(value)&&(!Number.isInteger(value)||Number.isSafeInteger(value));}
  function v1(value){return typeof value==="string"&&!/[\uD800-\uDFFF]/u.test(value);}
  function v2(value){return typeof value==="boolean";}
  function v3(value){if(!Array.isArray(value)||Object.keys(value).length!==value.length)return false;for(let i=0;i<value.length;i++)if(!Object.hasOwn(value,i)||!v1(value[i]))return false;return true;}
  function v4(value){if(value===null||typeof value!=="object"||Array.isArray(value))return false;const proto=Object.getPrototypeOf(value);return (proto===null||Object.getPrototypeOf(proto)===null)&&Object.keys(value).length===4&&Object.hasOwn(value,"hours")&&v0(value["hours"])&&Object.hasOwn(value,"name")&&v1(value["name"])&&Object.hasOwn(value,"paid")&&v2(value["paid"])&&Object.hasOwn(value,"tags")&&v3(value["tags"]);}
  return v4;
})();

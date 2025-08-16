
interface PropType {
    onKeyDown:any,
    value: string;
    placeholder: string;
    size: "big" | "small",
    onChange:any;
}

export const TextInput=({
    placeholder,
    size,
    onChange,
    value,
    onKeyDown
}: PropType)=> {
    return <input type="texxt"
    value={value}
    onKeyDown={onKeyDown}
    onChange={onChange}
        placeholder={placeholder} 
        style={{
        padding: size === "big" ? 20 : 10,
        margin: size === "big" ? 20 : 10,
        borderColor: "#009c7e",
        borderWidth: 1,
        borderRadius: 4,
        color: "#009c7e",
        backgroundColor: "#ebfef7"
    }}></input>
};
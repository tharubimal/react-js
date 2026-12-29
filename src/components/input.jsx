const Input = () => {
    return(
        <div>
            <label>Email</label>
            <input
            name="email"
            id="email"
            type="email"
            placeholder="johndoe@gmail.com"
            //? onchange={handleChange} 
            />
        </div>
    );
};

export default Input;
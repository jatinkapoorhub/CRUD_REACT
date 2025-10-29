import { useState } from "react"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
let UserForm = () => {
    let [fromvalue, setformvalue] = useState({ uname: "", email: "", phone: "", address: "", message: "" });
    let [FormStore, setFormStore] = useState([]);
    function getValue(event) {
        const { name, value } = event.target;
        setformvalue(prev => ({
            ...prev,
            [name]: value
        }));
        // setformvalue({
        //     [name]: value
        // });
    }
    function FormSubmit(event) {
        event.preventDefault();
        // If updating
        if (fromvalue.update === 'updated') {
            const updatedIndex = fromvalue.index;
            setFormStore(prevStore => {
                const updatedStore = [...prevStore];
                updatedStore[updatedIndex] = {
                    uname: fromvalue.uname,
                    email: fromvalue.email,
                    phone: fromvalue.phone,
                    address: fromvalue.address,
                    message: fromvalue.message
                };
                return updatedStore;
            });

            toast.success("Record updated successfully!");
            setformvalue({ uname: "", email: "", phone: "", address: "", message: "" });
            return;
        }
        const email = FormStore.some(
            (user) => user.email === fromvalue.email
        );
        const phone = FormStore.some(
            (user) =>
                user.phone === fromvalue.phone
        );

        if (email) {
            alert("This email already exists!");
            return;
        }
        if (phone) {
            alert("This phone number already exists!");
            return;
        }
        setFormStore(prevStore => {
            const newStore = [...prevStore, fromvalue];
            return newStore;
        });
        // setFormStore([...FormStore, fromvalue]);
        toast.success("Form submitted successfully!");
        setformvalue({ uname: "", email: "", phone: "", address: "", message: "" })
    }
    function DeleteRow(number) {
        let filter = FormStore.filter((val, id) => id != number);
        setFormStore(filter);
        toast.error("Record deleted successfully!");
    }
    function UpdateRow(updateindex) {
        let update = FormStore.find((val, id) => id == updateindex);
        update['update'] = 'updated';
        update['index'] = updateindex;
        if (update) {
            setformvalue(update);
        }
        // toast.success("Form update successfully!");
    }
    return (
        <>
            <ToastContainer position="top-right" autoClose={2000} theme="colored" />
            <div className="row">
                <div className="col-md-4 bg-light p-3">
                    <div className="card">
                        <div className="card-header text-center">
                            User Submission Form
                        </div>
                        <div className="card-body">
                            <form onSubmit={FormSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input type="text" onChange={getValue} className="form-control" value={fromvalue.uname} name="uname" placeholder="Enter your name" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input type="email" onChange={getValue} className="form-control" value={fromvalue.email} name="email" placeholder="Enter your email" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label">Phone</label>
                                    <input type="tel" onChange={getValue} className="form-control" value={fromvalue.phone} name="phone" placeholder="Enter your phone number" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="address" className="form-label">Address</label>
                                    <input type="text" onChange={getValue} className="form-control" value={fromvalue.address} name="address" placeholder="Enter your address" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="message" className="form-label">Message</label>
                                    <textarea onChange={getValue} name="message" className="form-control" value={fromvalue.message} rows="3" placeholder="Enter your message"></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Submit</button>
                            </form>
                        </div>
                        <div className="card-footer text-muted text-center">
                            Please fill out the form to submit your details.
                        </div>
                    </div>
                </div>
                <div className="col-md-8 bg-light p-3">
                    <table className="table">
                        <thead className="thead-dark">
                            <tr>
                                <th scope="col">Sno</th>
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Phone</th>
                                <th scope="col">Address</th>
                                <th scope="col">Message</th>
                                <th scope="col">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FormStore.length > 0 ?
                                (FormStore.map((value, key) => {
                                    return (
                                        <tr key={key}>
                                            <th scope="row">{key + 1}</th>
                                            <td>{value.uname}</td>
                                            <td>{value.email}</td>
                                            <td>{value.phone}</td>
                                            <td>{value.address}</td>
                                            <td>{value.message}</td>
                                            <td><button onClick={() => DeleteRow(key)} className="btn btn-danger btn-sm">Delete</button></td>
                                            <td><button onClick={() => UpdateRow(key)} className="btn btn-success btn-sm">Update</button></td>
                                        </tr>
                                    );
                                })) :
                                <tr>
                                    <td colSpan="8" className="text-center text-danger" >
                                        Data not found
                                    </td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}
export { UserForm }
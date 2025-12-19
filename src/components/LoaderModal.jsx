import "./LoaderModal.css";


const LoaderModal = ({ message = "Loading..." }) => {
    return (
        <div className="loader-overlay">
            <div className="loader-box">
                <p>{message}</p>
                <div className="spinner">
                
                </div>
            </div>
        </div>
    )
}

export default LoaderModal;
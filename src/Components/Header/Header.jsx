import React from 'react'

const Header = () => {
    return (
        <div>
            <div className="container-fluid header-top text-light py-3">
                <div className='row justify-content-center mx-auto'>
                    <div className='col-lg-6 col-md-6 col-sm-12'>
                        <p>
                            Free delivery for orders above ₦10,000 | Cashback don dey wait you!
                        </p>
                    </div>
                    <div className='col-lg-4 col-md-3 col-sm-12 text-end d-flex'>
                        <p className='me-5'>
                            <i className="bi bi-telephone me-3"></i>
                            0900-000-0000
                        </p>

                        <p>
                            <i className="bi bi-globe me-3"></i>
                            English
                            <i className="bi bi-chevron-down ms-3"></i>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;
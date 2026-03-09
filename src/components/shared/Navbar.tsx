"use client";
import {
    faPhone, faMagnifyingGlass, faCartArrowDown,
    faIdCard, faUserPlus, faRightFromBracket,
    faBars, faAngleDown, faPerson, faBolt, faPersonDress,
    faBabyCarriage, faSuitcaseMedical, faEllipsis, faXmark
    , faCartShopping
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faHeart, faUser } from "@fortawesome/free-regular-svg-icons";
import NavLink from "next/link";
import freshcartlogo from "../../assets/images/freshcart-logo.svg";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AppState } from "../../store/store";
import useLogout from "../../features/auth/hooks/useLogout";

export default function Navbar() {
    const { logout } = useLogout();

    const { isAuthenticated } = useSelector((state: AppState) => state.auth);
    const cart = useSelector((state: AppState) => state.cart);
    const wishlist = useSelector((state: AppState) => state.wishlist);
    const [isopen, setIsOpen] = useState(false);
    function toggleOffCanvas() {
        setIsOpen(!isopen);
    }

    return (
        <>
            <header>
                {/* top navigation */}
                <div className="container">
                    <div className=" hidden text-sm lg:flex justify-between items-center py-2 border-b border-gray-300/50">
                        <ul className="flex gap-5 items-center *:flex *:gap-2 *:items-center">
                            <li>
                                <FontAwesomeIcon icon={faPhone} />
                                <a href="tel:+1 (800) 123-4567">+1 (800) 123-4567</a>
                            </li>
                            <li>
                                <FontAwesomeIcon icon={faEnvelope} />
                                <a href="mailto:support@freshcart.com">support@freshcart.com</a>
                            </li>
                        </ul>
                        <ul className="flex gap-5 items-center">
                            <li>
                                <NavLink href="/track">track order</NavLink>
                            </li>
                            <li>
                                <NavLink href="/about">About</NavLink>
                            </li>
                            <li>
                                <NavLink href="/contact">Contact</NavLink>
                            </li>
                            <li>
                                <select>
                                    <option>EGP</option>
                                    <option>SAR</option>
                                    <option>AED</option>
                                </select>
                            </li>
                            <li>
                                <select>
                                    <option value="ar">العربيه</option>
                                    <option value="en">ENG</option>
                                </select>
                            </li>
                        </ul>
                    </div>

                    {/* medium */}
                    <nav className="flex py-5 justify-between items-center">
                        <h1>
                            <NavLink href="/">
                                <img src={freshcartlogo.src} alt="freshcart logo" />
                            </NavLink>
                        </h1>
                        <search className=" hidden lg:flex items-center relative">
                            <input className="form-control min-w-96" type="text" placeholder="search for Products" />
                            <FontAwesomeIcon className=" absolute right-5 top-1/2 -translate-1/2" icon={faMagnifyingGlass} />
                        </search>
                        <ul className=" hidden lg:flex gap-8 items-center py-2">
                            <li >
                                <NavLink href="/wishlist" className="flex flex-col items-center hover:text-primary-600 transition-colors duration-200">
                                    <div className="relative">
                                        <FontAwesomeIcon className="text-xl" icon={faHeart} />
                                        <span className="absolute -top-2 -right-2 size-5 flex justify-center items-center rounded-full bg-primary-600 text-white text-xs">
                                            {wishlist.numberOfWishlistItems}
                                        </span>
                                    </div>
                                    <span className="text-sm">wishlist</span>
                                </NavLink>
                            </li>
                            <li className="hover:text-primary-600 transition-colors duration-200">
                                <NavLink href="/cart" className="flex flex-col items-center">
                                    <div className="relative">
                                        <FontAwesomeIcon className="text-xl" icon={faCartShopping} />
                                        <span className="absolute -top-2 -right-2 size-5 flex justify-center items-center rounded-full bg-primary-600 text-white text-xs">
                                            {cart.numOfCartItems}
                                        </span>
                                    </div>
                                    <span className="text-sm">Cart</span>
                                </NavLink>
                            </li>
                            <li className="hover:text-primary-600 transition-colors duration-200">
                                <NavLink href="/profile" className="flex flex-col items-center">
                                    <FontAwesomeIcon className="text-xl" icon={faUser} />
                                    <span className="text-sm">Account</span>
                                </NavLink>
                            </li>

                            {isAuthenticated ? <li onClick={logout} className={`flex flex-col items-center hover:text-primary-600 transition-colors duration-200`}>
                                <FontAwesomeIcon className="text-xl" icon={faRightFromBracket} />
                                <span className="text-sm">logout</span>
                            </li> : <>
                                <li className="hover:text-primary-600 transition-colors duration-200">
                                    <NavLink href="/signup" className="flex flex-col items-center">
                                        <FontAwesomeIcon icon={faUserPlus} />
                                        <span className="text-sm">Signup</span>
                                    </NavLink>
                                </li>
                                <li className="hover:text-primary-600 transition-colors duration-200">
                                    <NavLink href="/login" className="flex flex-col items-center">
                                        <FontAwesomeIcon className="text-xl" icon={faIdCard} />
                                        <span className="text-sm">login</span>
                                    </NavLink>
                                </li>
                            </>}
                        </ul>
                        <button onClick={toggleOffCanvas} className="lg:hidden btn bg-primary-600 text-white hover:bg-primary-600/90">
                            <FontAwesomeIcon icon={faBars} />
                        </button>
                    </nav>
                </div>

                {/* category */}
                <nav className=" hidden lg:block bg-gray-100 py-4">
                    <div className="container flex gap-8 items-center ">
                        <div className="relative group ">
                            <button className=" btn flex items-center gap-3 bg-primary-600 text-white hover:bg-primary-600/90">
                                <FontAwesomeIcon icon={faBars} />
                                <span>All Category</span>
                                <FontAwesomeIcon icon={faAngleDown} />
                            </button>

                            <menu className=" hidden group-hover:block absolute top-10 min-w-60  rounded-lg *:py-3 shadow *:hover:bg-gray-100 *:px-3 bg-white divide-y-2 divide-gray-100">
                                <li>
                                    <Link className="flex gap-3 items-center" href={"/men"} >
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faPerson} />
                                        <span>Men's Fashion</span>
                                    </Link>
                                </li>

                                <li>
                                    <Link className="flex gap-3 items-center" href={'/woman'}>
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faPersonDress} />
                                        <span>Women's Fashion</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="flex gap-3 items-center" href={'/baby'}>
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faBabyCarriage} />
                                        <span>Baby & Toys</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="flex gap-3 items-center" href={'/beauty'}>
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faSuitcaseMedical} />
                                        <span> Beauty & Health</span>
                                    </Link>
                                </li>

                                <li>
                                    <Link className="flex gap-3 items-center" href={'/Electronics'}>
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faBolt} />
                                        <span>Electronics</span>
                                    </Link>

                                </li>
                                <li>
                                    <Link className="flex gap-3 items-center" href={'/ViewAll'}>
                                        <FontAwesomeIcon className="text-primary-600 text-xl" icon={faEllipsis} />
                                        <span>ViewAll</span>
                                    </Link>

                                </li>

                            </menu>

                        </div>
                        <ul className="flex gap-5">
                            <li>
                                <NavLink href="/">home</NavLink>
                            </li>
                            <li>
                                <NavLink href="/recently-add">recently-add</NavLink>
                            </li>
                            <li>
                                <NavLink href="/Featured-products">Featured products</NavLink>
                            </li>
                            <li>
                                <NavLink href="/offers">offers</NavLink>
                            </li>
                            <li>
                                <NavLink href="/brands">brands</NavLink>
                            </li>
                        </ul>
                    </div>
                </nav>

                {/* OffCanvas */}
                {isopen && (
                    <>
                        <div onClick={toggleOffCanvas} className="lg:hidden background fixed z-30 inset-0 bg-black/40 transition-opacity duration-300"></div>
                        <div className="lg:hidden offcanvas animate-slide-in space-y-7 fixed z-40 top-0 left-0 w-80 h-full bg-white p-6 shadow-2xl">
                            <div className="logo flex items-center justify-between gap-3 mb-5">
                                <img src={freshcartlogo.src} alt="freshcart logo" />
                                <button onClick={toggleOffCanvas} className="btn rounded-full">
                                    <FontAwesomeIcon icon={faXmark} />
                                </button>
                            </div>
                            <search className="flex items-center relative border-t border-gray-300/50 pt-5">
                                <input className="form-control min-w-64" type="text" placeholder="search for Products" />
                                <FontAwesomeIcon className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" icon={faMagnifyingGlass} />
                            </search>
                            <div >
                                <h2 className="text-xl font-bold mb-3">Main Menu</h2>
                                <ul className=" *:py-3 *:px-2  *:hover:bg-gray-100 space-y-2">
                                    <li>
                                        <NavLink href="/wishlist" className="flex items-center space-x-3 hover:text-primary-600 transition-colors duration-200">
                                            <div className="relative">
                                                <FontAwesomeIcon className="text-xl" icon={faHeart} />
                                                <span className="absolute -top-2 -right-2 size-5 flex justify-center items-center rounded-full bg-primary-600 text-white text-xs">
                                                    {wishlist.numberOfWishlistItems}
                                                </span>
                                            </div>
                                            <span className="text-sm">wishlist</span>
                                        </NavLink>
                                    </li>
                                    <li className="hover:text-primary-600 transition-colors duration-200">
                                        <NavLink href="/cart" className="flex items-center space-x-3">
                                            <div className="relative">
                                                <FontAwesomeIcon className="text-xl" icon={faCartShopping} />
                                                <span className="absolute -top-2 -right-2 size-5 flex justify-center items-center rounded-full bg-primary-600 text-white text-xs">
                                                    {cart.numOfCartItems}
                                                </span>
                                            </div>
                                            <span className="text-sm">Cart</span>
                                        </NavLink>
                                    </li>
                                    <li className="hover:text-primary-600 transition-colors duration-200">
                                        <NavLink href="/profile" className="flex  items-center space-x-1">
                                            <FontAwesomeIcon className="text-xl" icon={faUser} />
                                            <span className="text-sm">Account</span>
                                        </NavLink>
                                    </li>
                                </ul>
                            </div>

                            <div className="border-t-2 border-gray-300/50 pt-5">
                                <h2 className="text-xl font-bold mb-3">Account</h2>
                                <ul className=" *:py-3 *:px-2  *:hover:bg-gray-100 transition-colors duration-200 space-y-2">

                                    {isAuthenticated ? <li onClick={logout} className={`flex  items-center hover:text-primary-600 transition-colors duration-200 space-x-1`}>
                                        <FontAwesomeIcon className="text-xl" icon={faRightFromBracket} />
                                        <span className="text-sm">logout</span>
                                    </li> : (<>
                                        <li className="hover:text-primary-600 transition-colors duration-200 ">
                                            <NavLink href="/signup" className="flex  items-center space-x-1">
                                                <FontAwesomeIcon icon={faUserPlus} />
                                                <span className="text-sm">Signup</span>
                                            </NavLink>
                                        </li>
                                        <li className="hover:text-primary-600 transition-colors duration-200">
                                            <NavLink href="/login" className="flex  items-center  space-x-1">
                                                <FontAwesomeIcon className="text-xl" icon={faIdCard} />
                                                <span className="text-sm">login</span>
                                            </NavLink>
                                        </li>
                                    </>)}
                                </ul>
                            </div>
                        </div>
                    </>
                )}
            </header>
        </>
    );
}

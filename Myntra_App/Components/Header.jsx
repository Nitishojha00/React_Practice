
export default function Header() {
  return (
    <div id="header">
      <div id="logo">
        <img src="https://cdn.freelogovectors.net/wp-content/uploads/2020/02/myntra-logo.png" alt="MyntraLogo" width={45} />
      </div>
      <div id="opt1">
        <div>Men</div>
        <div>Women</div>
        <div>Kids</div>
        <div>Home</div>
        <div>Beauty</div>
        <div>GenZ</div>
        <div>Studio</div>
      </div>
      <div id="searchBar">
        <div width={25}>
            <img 
            src="https://cdn-icons-png.flaticon.com/512/622/622669.png" 
            alt="search" 
            width={20} 
          />
        </div>     
         <div id="content">Search for products, brand and more</div>
      </div>
      <div id="opt2">
        <div id="Profile">
          <img src="https://cdn-icons-png.flaticon.com/512/747/747376.png" alt="Profile" width={24} />
          <div>Profile</div>
        </div>
        <div id="wishList">
          <img src="https://cdn-icons-png.flaticon.com/512/833/833472.png" alt="Wishlist" width={24} />
          <div>WishList</div>
        </div>
        <div id="bag">
          <img src="https://cdn-icons-png.flaticon.com/512/891/891462.png" alt="Bag" width={24} />
          <div>Bag</div>
        </div>
      </div>
    </div>
  );
}

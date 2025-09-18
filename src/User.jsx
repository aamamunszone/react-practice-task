import './User.css';

export default function User({ user }) {
  // console.log(user);
  const { id, name, username, email, website, phone, address, company } = user;
  return (
    <div className='user'>
      <div className="componentBody">
        <div>
          <h3>ID: {id.toString().padStart(2, '0')}</h3>
          <h2>Name: <span style={{color: 'forestgreen'}}>{name}</span></h2>
        </div>
        <div>
          <ul className="noneStyledList">
            <li className="boldedList">Username: <span style={{color: 'orangered'}}>{username}</span></li>
            <li className="boldedList">Email: <span style={{color: 'darkred'}}>{email}</span></li>
            <li className="boldedList">Website: <span style={{color: 'magenta'}}>{website}</span></li>
            <li className="boldedList">Phone: <span style={{color: 'blue'}}>{phone}</span></li>
            <li className="address">
              <span className="boldedList">Address:</span>
              <ul className="noneStyledList">
                <li>Street: {address.street}</li>
                <li>Suite: {address.suite}</li>
                <li>City: {address.city}</li>
                <li>Zipcode: {address.zipcode}</li>
                <li className="geo-location">
                  Geo Location:
                  <ul className="noneStyledList">
                    <li>Latitude: {address.geo.lat}</li>
                    <li>Longitude: {address.geo.lng}</li>
                  </ul>
                </li>
              </ul>
            </li>

            <li className="company">
              <span className="boldedList">Company:</span>
              <ul className="noneStyledList">
                <li>Name: {company.name}</li>
                <li>Slogan: {company.catchPhrase}</li>
                <li>Type: {company.bs}</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

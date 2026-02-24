import React, { use } from 'react';

const Countries = ({CountriesData}) => {

    const {countries} = use(CountriesData)

    console.log(countries.length);
    return (
        <div>
            
        </div>
    );
};

export default Countries;
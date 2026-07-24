  export const validate = (ticketSearch,setErrors) => {

    let tempErrors = {};
    if (!ticketSearch.From) {
      tempErrors.From = 'From is required';
    } 
    
    if (!ticketSearch.To) {
      tempErrors.To = 'To is required';

    } 
     if (!ticketSearch.ddmmyy) {
      tempErrors.ddmmyy = 'ddmmyy must required ';
    }
    if (!ticketSearch.classes) {
      tempErrors.classes = 'classes must required ';
    }
    if (!ticketSearch.category) {
      tempErrors.category = 'category must required ';
    }
     if (!ticketSearch.personwithDisibility) {
      tempErrors.personwithDisibility = 'personwithDisibility must required ';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; // Returns true if no errors
  };
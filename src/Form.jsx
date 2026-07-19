import { useForm } from 'react-hook-form';
import { DevTool } from "@hookform/devtools";
import { useEffect } from 'react';
// devtool is for testing only

function Form() {
  //watch and getvalues does the same task
  const { register, handleSubmit, control, formState, watch, 
    getValues, setValue, reset, trigger } = useForm({
    // we can use default values in input fields
    defaultValues:{
      name: "",
      email:"",
      age: 24,
      social: {
        facebook: "",
        twitter: ""     
       },
       phonenumber: ["",""],
       dob: new Date()
    },
    // mode: "onBlur"  //on on blur the value will be cheked on bur event
  });

  //on on blur the value will be cheked on bur event

  // if we want to et data using apis
  // const { register, handleSubmit, control, formState} = useForm({
  //   defaultValues: async () => {
  //     const url = "https://jsonplaceholder.typicode.com/users/1";
  //     const response = await fetch(url);
  //     const data = await response.json();
  //     return {
  //       name: data.name,
  //       email: data.email,
  //       age: 18
  //     }
  //   }
  // })

  const { errors, dirtyFields, 
    touchedFields, isDirty, isValid, 
    isSubmitting, isSubmitted, isSubmitSuccessful, submitCount } = formState;  // to show errors we can also use dirtyFields, touchFields
 //to check what usefORM provides us
// is valid i used to check the form is valid or not
  // console.log(useForm());
  // console.log({dirtyFields, touchedFields, isDirty});
  console.log({ isSubmitting, isSubmitted, isSubmitSuccessful, submitCount });

  
  const onSubmit = (data) => {
    console.log(data);
  }

  // const watchName = watch("name");
  //  const watchName = watch(["name", "email"]);
  //  const watchName = watch();

  //we can get values of the input fields using getValues method
  const getFormValue = () => {
    //  const values = getValues()
     const values = getValues("name", "email")
     console.log(values)
  }

  //we can set values in the input fields using this method eg: otp auto fill
  const setFormValue = () => {
    setValue("name", "Testing", {
      shouldDirty: true,      // this is to make the default true for the set values
      shouldTouch: true,
      shouldValidate: true
    })
  }

  // it is a second method we pass in the handle submit to show the errors we se loop to show all errors together
  const onError = (errors) => {
         console.log("Errors :", errors );
  }

  //to empty the fields after submition
  useEffect(()=> {
    if(isSubmitSuccessful){
      reset()
    }
  },[isSubmitSuccessful])


  //validation using api


  return (
  <div>
       {/* <h1>{watchName}</h1> */}
       {/* <p>{JSON.stringify(watchName)}</p> */}
        <form onSubmit={handleSubmit(onSubmit, onError)}>
        <label htmlFor="name">Name:</label><br />
        <input type="text" id="name" 
        {...register("name", { 
          // disabled: true,  //to disable the input field
          required: 'Name is required.'
        })}/>
        {errors.name && <p className="error">{errors.name?.message}</p>}
        <br /><br />
        
        <label htmlFor="email">Email:</label><br />
        <input type="email" id="email" {...register("email", {
            // disabled: watch("name") === "", //this will disable the email field as long the name field is empty
            required: 'Email is required.',  
            pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: 'Invalid email address'
               },
               //this is a cutom validation
               validate:{ 
                notAdminEmail: (value) => {
                return(
                 value !== "admin@example.com" || "Enter a diffreent email address."
                )
               },

               notBloackListedEmail: (value) => {
                  return(
                    !value.endsWith("@yopmail.com") || "This domain is not allowed."
                  )
               },
               //to check if the email is already exists or not.....
               availableEmail: async (value) => {
                  const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${value}`);
                  const data = await response.json();
                  return data.length === 0 || "Email alreaady exists."; 
                }

              }
        })}/>
         {/* //to show error to the users */} 
        {errors.email && <p className="error">{errors.email?.message}</p>}
        <br /><br />
        
        <label htmlFor="age">Age:</label><br />
        <input type="number" id="age" 
        {...register("age", {
           required: 'Age is required.',
           valueAsNumber: true,
           min:{value:18,
            message: "Age must be atleast 18"
           },
           max:{value:25,
            message: "Age must be at most 25"
           }
        })}/>
        {errors.age && <p className="error">{errors.age?.message}</p>}
        <br /><br />

        <label htmlFor="gender">Gender</label>
        <label htmlFor="gender">
           <input type="radio" value="male" {...register("gender", {
            required: "Gender is required" })}/>
            Male
        </label>
        <label htmlFor="radio">
          <input type="radio" value="female" {...register("gender")}/>
          Female
        </label>
        {errors.gender && <p className="error">{errors.gender?.message}</p>}
        <br /><br />

        <label htmlFor="skills">Skills</label>
        <label htmlFor="skills">
           <input type="checkbox" value="rect" {...register("skills")}/>
            React JS
        </label>
        <label htmlFor="skills">
          <input type="checkbox" value="node" {...register("skills")}/>
          Node JS
        </label>
         <label htmlFor="skills">
          <input type="checkbox" value="mongobd" {...register("skills")}/>
          Mongo DB
        </label>
        {errors.gender && <p className="error">{errors.gender?.message}</p>}
        <br /><br />

        <label htmlFor="country">Country:</label><br />
        <select id="country" {...register("country", {
          required: "Please Choose A country."
        })}>
           <option value="">select Country</option>
           <option value="india">India</option>
           <option value="pakistan">Pakistan</option>
           <option value="bangladesh">Bangladesh</option>
        </select>
        {errors.country && <p className="error">{errors.country?.message}</p>}
        <br /><br />

        <label htmlFor="dob">DOB:</label><br />
        <input type="date" id="dob" 
        {...register("dob", {
          valueAsDate: true,
          required: "DOB is required." 
        })}/>
        <br /><br />

         <label htmlFor="Facebook">Facebook:</label><br />
        <input type="text" id="facebook" 
        {...register("social.facebook")}/>
        <br /><br />
        
        <label htmlFor="twitter">Twitter:</label><br />
        <input type="text" id="twitter" 
        {...register("social.twitter")}/>
        <br /><br />

        <label htmlFor="primary-phonenumber">Primary Phone Number:</label><br />
        <input type="text" id="primary-phonenumber" 
        {...register("phonenumber.0")}/>
        <br /><br />

         <label htmlFor="secondary-phonenumber">secondary Phone Number:</label><br />
        <input type="text" id="secondary-phonenumber" 
        {...register("phonenumber.1")}/>
        <br /><br />
        {/* <button type="submit" disabled={!isValid }>Submit</button> */}
        <button type="submit">Submit</button>
        <button type="button" onClick={getFormValue}>Get Values</button>
        <button type="button" onClick={setFormValue}>Set Values</button>
        <button type="button" onClick={() => trigger()}>Validate</button>
         
        <br />
        <button type="button" onClick={ () => reset({
          name: "john doe",
          email: "john@yopmail.com"
        }) }>Reset</button>
    </form>
       <DevTool control={control} placement="top-left" />
  </div>
  )
}

export default Form
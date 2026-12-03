"use client";

import { Label } from "@/components/ui/label";
import { initialSignupFormData, RegformControls } from "../utils";
import CommonFormElement from "@/components/ui/form-element/page";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { regUserAction } from "@/actions";
import {useRouter} from "next/navigation"



function SignUp() {

    const [signUpFormData, setSignupFormData] = useState(initialSignupFormData);
    const router = useRouter();

    

    function handleSignUpBtnValid() {
        return Object.keys(signUpFormData).every((key) => signUpFormData[key].trim() !== '')
    }
async function handleSignUp() {
    const result = await regUserAction(signUpFormData);
    console.log(result)

    if(result?.success) {
        router.push('/sign-in');
    } else {
        alert(result?.message ?? "Something went wrong");
    }
 }

    return(
        <div>
            <h1>Sign up jorr</h1>
            <form action={handleSignUp}>
            {
                RegformControls.map((controlItem)=> (
                    <div key={controlItem.name}>
                       <Label>{controlItem.label}</Label>
                        <CommonFormElement
                            value={signUpFormData[controlItem.name]}
                            currentItem={controlItem}
                            onChange={(event)=> 
                                setSignupFormData({
                                ...signUpFormData,
                                [event.target.name]: event.target.value,
                            })}
                            />
                    </div>
                ))}
                <Button disabled={!handleSignUpBtnValid()}
                className="disabled:opacity-65"
                type="submit">Sign Up</Button>
            </form>
        </div>
    )
}


export default SignUp;

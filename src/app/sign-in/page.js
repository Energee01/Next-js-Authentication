"use client"

import CommonFormElement from "@/components/ui/form-element/page";
import { Label } from "@/components/ui/label";
import { initialLoginFormData, LoginFormControls } from "../utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { loginUserAction } from "@/actions";
import { useRouter } from "next/navigation";


function SignIn() {

    const [signInFormData, setSignInFormData]= useState(initialLoginFormData);
    const router = useRouter();


    async function handleSignIn() {
        const result = await loginUserAction(signInFormData);
        console.log(result);

        if(result?.success){
            router.push('/')
        } else {
            alert(result?.message ?? "Unable to sign in");
        }
    }
    return (
        <div>
            <h1> Login </h1>
            <form action={handleSignIn}>
                {
                    LoginFormControls.map(controlItem=>
                    <div key={controlItem.name}>
                        <Label>{controlItem.label}</Label>
                        <CommonFormElement
                        currentItem={controlItem}
                        value={signInFormData[controlItem.name]}
                        onChange={(event) =>
                            setSignInFormData({
                                    ...signInFormData,
                                    [event.target.name]: event.target.value,
                                })
                            }/>
                        </div>
                    )}
                <Button type="submit">Sign In</Button>
            </form>
        </div>
    )
}

export default SignIn;
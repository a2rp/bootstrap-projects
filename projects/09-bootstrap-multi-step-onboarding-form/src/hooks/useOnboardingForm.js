import { useState } from "react";
import { initialFormValues } from "../data/onboardingData.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep(stepIndex, values) {
    const nextErrors = {};

    if (stepIndex === 0) {
        if (!values.fullName.trim()) nextErrors.fullName = "Enter your name to continue.";
        if (!values.email.trim()) {
            nextErrors.email = "Enter your email address to continue.";
        } else if (!emailPattern.test(values.email.trim())) {
            nextErrors.email = "Enter an email address in a valid format.";
        }
    }

    if (stepIndex === 1) {
        if (!values.role) nextErrors.role = "Choose the role that best describes you.";
        if (!values.experience) nextErrors.experience = "Choose your experience level.";
    }

    if (stepIndex === 2 && values.goals.length === 0) {
        nextErrors.goals = "Choose at least one area to get started.";
    }

    return nextErrors;
}

function useOnboardingForm() {
    const [values, setValues] = useState(() => ({ ...initialFormValues }));
    const [currentStep, setCurrentStep] = useState(0);
    const [errors, setErrors] = useState({});
    const [isComplete, setIsComplete] = useState(false);

    function updateField(name, value) {
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => {
            const nextErrors = { ...current };
            delete nextErrors[name];
            return nextErrors;
        });
    }

    function toggleGoal(goal) {
        setValues((current) => {
            const selected = current.goals.includes(goal);
            return {
                ...current,
                goals: selected
                    ? current.goals.filter((item) => item !== goal)
                    : [...current.goals, goal],
            };
        });
        setErrors((current) => ({ ...current, goals: undefined }));
    }

    function nextStep() {
        const nextErrors = validateStep(currentStep, values);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return false;

        setCurrentStep((step) => Math.min(step + 1, 3));
        return true;
    }

    function previousStep() {
        setErrors({});
        setCurrentStep((step) => Math.max(step - 1, 0));
    }

    function goToStep(stepIndex) {
        if (stepIndex >= 0 && stepIndex <= 2) {
            setErrors({});
            setCurrentStep(stepIndex);
        }
    }

    function completeDemo() {
        if (currentStep === 3) setIsComplete(true);
    }

    function restart() {
        setValues({ ...initialFormValues });
        setCurrentStep(0);
        setErrors({});
        setIsComplete(false);
    }

    return {
        values,
        currentStep,
        errors,
        isComplete,
        updateField,
        toggleGoal,
        nextStep,
        previousStep,
        goToStep,
        completeDemo,
        restart,
    };
}

export default useOnboardingForm;

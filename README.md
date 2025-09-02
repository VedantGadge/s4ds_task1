# S4DS Task 1: Git & PR Rescue

This repository contains the solution for Task 1, which focuses on Git fundamentals, including forking, branching, fixing issues, and creating Pull Requests.

## Objective
The goal of this task was to fork the provided repository, identify and fix the problems listed in the "Issues" tab, and submit the solution via a well-documented Pull Request.

---
## Process Followed
1.  **Forked** the original repository (`VedantGadge/s4ds_task1`) to my own GitHub account.
2.  **Cloned** the forked repository to my local machine.
3.  Created a new branch named `Aeklavya_dev` and switched to it.
4.  Analyzed the issues listed in the original repository's "Issues" tab.
5.  Implemented the necessary code changes to resolve these issues.
6.  Staged and **committed** the fixes with a clear and descriptive commit message.
7.  **Pushed** the `Aeklavya_dev` branch to my remote fork on GitHub.
8.  Opened a **Pull Request** from my `Aeklavya_dev` branch to the `main` branch of the original repository.

---
## Issues Fixed
Below is a summary of the issues that were resolved in this Pull Request:

* **Fixes #1: Misaligned Navigation Bar**
    * **Problem:** The navigation links in the header were not centered vertically with the logo.
    * **Solution:** Applied flexbox properties (`align-items: center`) to the parent navigation container to ensure proper alignment.

* **Fixes #2: Broken Profile Image**
    * **Problem:** The main profile image was not displaying due to an incorrect file path in the `src` attribute.
    * **Solution:** Corrected the `src` attribute in the `<img>` tag to point to the valid image location.

* **Fixes #3: Contact Form Submit Button Unresponsive**
    * **Problem:** Clicking the "Submit" button on the contact form did not perform any action.
    * **Solution:** Added a JavaScript event listener to the button to handle the click event and prevent the default form submission behavior.
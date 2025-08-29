sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast"
], function(Controller, JSONModel, MessageToast) {
	"use strict";

	return Controller.extend("converted.registerview.controller.RegisterView", {
		onInit: function() {
			// Load mock data
			const oRegisterDataModel = new JSONModel();
			oRegisterDataModel.loadData("model/mockData/registerData.json");
			this.getView().setModel(oRegisterDataModel, "registerData");
		},

		onLetsGoPress: function() {
			// Form validation
			if (this.validateForm()) {
				MessageToast.show("Registration successful!");
				// Add your registration logic here. For this example, a simple message toast suffices.
			}
		},

		validateForm: function() {
			const oView = this.getView();
			const oUsername = oView.byId("usernameInput");
			const oEmail = oView.byId("emailInput");
			const oPassword = oView.byId("passwordInput");
			const oConfirmPassword = oView.byId("confirmPasswordInput");
			const oGender = oView.byId("genderDropdown");
			const oAgreeTerms = oView.byId("agreeTermsCheckbox");

			let isValid = true;

			// Check for empty fields
			if (!oUsername.getValue()) {
				oUsername.setValueState("Error");
				isValid = false;
			}
			if (!oEmail.getValue()) {
				oEmail.setValueState("Error");
				isValid = false;
			}
			if (!oPassword.getValue()) {
				oPassword.setValueState("Error");
				isValid = false;
			}
			if (!oConfirmPassword.getValue()) {
				oConfirmPassword.setValueState("Error");
				isValid = false;
			}
			if (!oGender.getSelectedKey()) {
				// Handle the case when no gender is selected
				MessageToast.show("Please select a gender.");
				isValid = false;
			}
			if (!oAgreeTerms.getSelected()) {
				MessageToast.show("Please agree to the terms and conditions.");
				isValid = false;
			}

			// Check for password match
			if (oPassword.getValue() !== oConfirmPassword.getValue()) {
				oPassword.setValueState("Error");
				oConfirmPassword.setValueState("Error");
				MessageToast.show("Passwords do not match.");
				isValid = false;
			}

			return isValid;
		}
	});
});

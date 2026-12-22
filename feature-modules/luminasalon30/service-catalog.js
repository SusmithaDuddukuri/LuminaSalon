(function (root) {
    "use strict";

    var definition = {
        key: "service-catalog",
        title: "Add salon service catalog module",
        description: "Organize salon services with categories, descriptions, durations and pricing.",
        requiredFields: ["id","name"],
        validate: function (record) {
            var errors = [];

            if (!record || typeof record !== "object" || Array.isArray(record)) {
                return ["A record object is required."];
            }

            definition.requiredFields.forEach(function (field) {
                var value = record[field];

                if (value === undefined || value === null ||
                    (typeof value === "string" && value.trim() === "")) {
                    errors.push(field + " is required.");
                }
            });

            return errors;
        },
        createRecord: function (record) {
            var errors = definition.validate(record);

            if (errors.length > 0) {
                return {
                    valid: false,
                    errors: errors,
                    data: null
                };
            }

            return {
                valid: true,
                errors: [],
                data: Object.assign({}, record)
            };
        }
    };

    root.LuminaSalonExtensions = root.LuminaSalonExtensions || {};
    root.LuminaSalonExtensions[definition.key] = definition;
})(typeof globalThis !== "undefined" ? globalThis : this);
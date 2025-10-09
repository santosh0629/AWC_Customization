/**
 * @module js/ClaimMultipleTasksService
 */

import cdmSvc from 'soa/kernel/clientDataModel';

var exports = {};

/**
 * Build input array for performAction3
 * @param {Array} selectedObjects
 * @returns {Array} Array of supporting objects that needs to be claimed
 */
export let buildClaimInputs = function(selectedObjects) {
    const inputList = [];
    //console.log("Entering into the buildClaimInputs function");
    selectedObjects.forEach(obj => {
        if (!obj || !obj.uid) return;

        const mo = cdmSvc.getObject(obj.uid);
        if (!mo) return;

        let actionableObj = null;

        // If it's a signoff, get parent task
        if (mo.modelType?.typeHierarchyArray?.includes('Signoff')) {
            const parentUid = mo.props?.fnd0ParentTask?.dbValues?.[0];
            actionableObj = parentUid ? cdmSvc.getObject(parentUid) : null;
        } else if (mo.modelType?.typeHierarchyArray?.includes('EPMTask')) {
            actionableObj = mo;
        }

        if (actionableObj) {
            const parentProcessUid = actionableObj.props?.parent_process?.dbValues?.[0];
            const supportingObject = parentProcessUid ? cdmSvc.getObject(parentProcessUid) : null;

            inputList.push({
                actionableObject: actionableObj,
                action: "SOA_EPM_claim_action",
                password: "",
                supportingValue: "",
                supportingObject: supportingObject,
                propertyNameValues: {}
            });
        }
    });

    return inputList;
};

/**
  * This factory creates a service and returns exports
  *
  * @member ClaimMultipleTasksService
*/

export default exports = {
    buildClaimInputs
};
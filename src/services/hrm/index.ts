import {
	allowanceDeductionKey,
	allowanceDeductionMutation,
	allowanceDeductionQuery,
} from './allowance-deduction';
import {
	departmentKey,
	departmentMutation,
	departmentQuery,
} from './department';
import {
	designationKey,
	designationMutation,
	designationQuery,
} from './designation';
import { holidayKey, holidayMutation, holidayQuery } from './holiday';
import { leaveKey, leaveMutation, leaveQuery } from './leave';
import { leaveTypeKey, leaveTypeMutation, leaveTypeQuery } from './leave-type';

export const hrmKey = {
	leaveType: leaveTypeKey,
	leave: leaveKey,
	department: departmentKey,
	designation: designationKey,
	holiday: holidayKey,
	allowanceDeduction: allowanceDeductionKey,
};

export const hrmQuery = {
	leaveType: leaveTypeQuery,
	leave: leaveQuery,
	department: departmentQuery,
	designation: designationQuery,
	holiday: holidayQuery,
	allowanceDeduction: allowanceDeductionQuery,
};

export const hrmMutation = {
	leaveType: leaveTypeMutation,
	leave: leaveMutation,
	department: departmentMutation,
	designation: designationMutation,
	holiday: holidayMutation,
	allowanceDeduction: allowanceDeductionMutation,
};

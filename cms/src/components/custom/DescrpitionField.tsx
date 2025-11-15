import React from 'react'
import type { TextFieldServerComponent } from 'payload';

const DescriptionField: TextFieldServerComponent = ({field:{custom={}}}) => {
	return (
		<span className="idaDescritionsComponent">{custom.text}</span>
	);
}

export default DescriptionField;

'use client'
import React, { useState } from 'react'
import { useForm, useAllFormFields } from '@payloadcms/ui'
import { reduceFieldsToValues } from 'payload/shared'

const copiaOriginal = {
  texto: 'Texto original',
  richText: [{ type: 'paragraph', children: [{ text: 'RichText original' }] }],
  imagenes: [
    { id: 'default-image-id', src: '/path/to/original.jpg' },
  ],
  // ...otros campos
}

const ResetGroupButton: React.FC<{ path: string }> = ({ path }) => {
  const { submit } = useForm()
  const [fields, dispatchFields] = useAllFormFields()
  const [loading, setLoading] = useState(false)

  const handleReset = async () => {
    setLoading(true)

    // recorre los campos originales
    Object.entries(copiaOriginal).forEach(([key, value]) => {
      dispatchFields({
        type: 'UPDATE',
        path: `${path}.${key}`, // ej. Demo.texto
        value: value,
      })
    })

    // opcional: guarda los cambios
    await submit()
    setLoading(false)
  }

  return (
    <button type="button" onClick={handleReset} disabled={loading}>
      {loading ? 'Restaurando...' : 'Resetear a original'}
    </button>
  )
}

export default ResetGroupButton

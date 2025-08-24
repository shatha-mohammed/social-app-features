import React from 'react'
import { Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter} from "@heroui/react";

export default function ModalComponent({isOpen,isLoading, onOpenChange, deleteFunction, title, description= "Are you sure? You won't be able to revert this!"}) {
  return (
   <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
            { title && <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>}
              <ModalBody>
                <p>{description}</p>
              </ModalBody>
              <ModalFooter>
                <Button color="defult" variant="light" onPress={onClose}>
                  cancel
                </Button>
                <Button color="danger" isLoading={isLoading} onPress={() =>deleteFunction(onClose)}>
                  Delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
  )
}

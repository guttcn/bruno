import { useUiTranslation } from '../../../../../../i18n/useUiTranslation';
import React from 'react';
import Modal from 'components/Modal';
import Help from 'components/Help';
import { getItemTypeLabel } from 'utils/collections';

const CollectionItemInfo = ({ item, onClose }) => {
  const uiText = useUiTranslation();
  const { name, filename, type } = item;
  const itemTypeLabel = getItemTypeLabel(item);

  return (
    <Modal
      size="md"
      title={uiText('Info')}
      handleCancel={onClose}
      hideCancel={true}
      hideFooter={true}
    >
      <div className="w-fit flex flex-col h-full">
        <table className="w-full border-collapse">
          <tbody>
            <tr className="">
              <td className="py-2 px-2 text-left text-muted ">
                {itemTypeLabel} {uiText('Name')}
              </td>
              <td className="py-2 px-2 text-nowrap truncate max-w-[500px]" title={name}>
                <span className="mr-2">:</span>{name}
              </td>
            </tr>
            <tr className="">
              <td className="py-2 px-2 text-left text-muted flex items-center">
                {type == 'folder' ? uiText('Folder Name') : uiText('File Name')}
                <small className="font-normal text-muted ml-1">{uiText('(on filesystem)')}</small>
                {type == 'folder' ? (
                  <Help width="300">
                    <p>
                      The name of the folder on your filesystem.
                    </p>
                  </Help>
                ) : (
                  <Help width="300">
                    <p>
                      Bruno saves each request as a file in your collection's folder.
                    </p>
                  </Help>
                )}
              </td>
              <td className="py-2 px-2 break-all text-nowrap truncate max-w-[500px]" title={filename}>
                <span className="mr-2">:</span>
                {filename}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Modal>
  );
};

export default CollectionItemInfo;

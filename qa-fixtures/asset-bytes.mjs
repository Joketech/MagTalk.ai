// Older fingerprints were recorded on Windows, where some text assets (mask JSON, SVG)
// were checked out with CRLF line endings. The repository stores them with LF
// (.gitattributes eol=lf). A difference in line endings alone is not a content change;
// every other byte must still match the recorded fingerprint exactly.
import {createHash} from 'node:crypto';

const sha=value=>createHash('sha256').update(value).digest('hex');
const textAsset=src=>/\.(json|svg|txt|csv)$/i.test(src);

export function sameAssetContent(src,bytes,expected){
 if(sha(bytes)===expected)return true;
 if(!textAsset(src))return false;
 const lf=bytes.toString('utf8').replace(/\r\n/g,'\n');
 return sha(lf)===expected||sha(lf.replace(/\n/g,'\r\n'))===expected;
}

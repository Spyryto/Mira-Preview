<?php
declare(strict_types=1);
return (static function(){
    $v0=static function($value): bool {return (is_int($value)||is_float($value))&&is_finite((float)$value)&&(floor((float)$value)!==(float)$value||abs($value)<=9007199254740991);};
    $v1=static function($value): bool {return is_string($value)&&preg_match('//u',$value)===1;};
    $v2=static function($value): bool {return is_bool($value);};
    $v3=static function($value) use ($v1): bool {if(!is_array($value)||!array_is_list($value))return false;foreach($value as $item)if(!$v1($item))return false;return true;};
    $v4=static function($value) use ($v0,$v1,$v2,$v3): bool {return is_array($value)&&!array_is_list($value)&&count($value)===4&&array_key_exists("\x68\x6f\x75\x72\x73",$value)&&$v0($value["\x68\x6f\x75\x72\x73"])&&array_key_exists("\x6e\x61\x6d\x65",$value)&&$v1($value["\x6e\x61\x6d\x65"])&&array_key_exists("\x70\x61\x69\x64",$value)&&$v2($value["\x70\x61\x69\x64"])&&array_key_exists("\x74\x61\x67\x73",$value)&&$v3($value["\x74\x61\x67\x73"]);};
    return $v4;
})();

<?php

namespace App\Exceptions;

use App\Enums\ErrorCode;
use Illuminate\Contracts\Debug\ShouldntReport;
use InvalidArgumentException;
use RuntimeException;

final class BusinessException extends RuntimeException implements ShouldntReport
{
    public function __construct(
        public readonly ErrorCode $errorCode,
        string $message,
        public readonly int $status = 409,
        public readonly array $errors = [],
    ) {
        if ($status < 400 || $status >= 500) {
            throw new InvalidArgumentException(
                'Business exception status must be a 4xx HTTP status.'
            );
        }

        parent::__construct($message);
    }
}
